import os
import json
import google.generativeai as genai
import faiss
import numpy as np
from dotenv import load_dotenv
import time
import asyncio

load_dotenv()
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel('gemini-3.5-flash-lite')

# RAG DB variables
index = None
chunks = []

def embed_text(text_chunks):
    # Call Gemini Embedding API
    result = genai.embed_content(
        model="models/gemini-embedding-2",
        content=text_chunks,
        task_type="retrieval_document"
    )
    return np.array(result['embedding'], dtype=np.float32)

def init_rag():
    global index, chunks
    # This function is supposed to run once when the server starts.
    # We will build the index and save it to disk to avoid rebuilding it.
    if os.path.exists('faiss_index.bin') and os.path.exists('chunks.json'):
        print("Loading existing FAISS index...")
        index = faiss.read_index('faiss_index.bin')
        with open('chunks.json', 'r', encoding='utf-8') as f:
            chunks = json.load(f)
        return
        
    print("Building FAISS index from textbook...")
    textbook_path = r"../midas-react-source/src/data/textbook.js"
    if not os.path.exists(textbook_path):
        print("Textbook not found!")
        return
        
    with open(textbook_path, 'r', encoding='utf-8') as f:
        content = f.read()
        
    # Extract just the raw text
    import re
    match = re.search(r'const TEXTBOOK_CONTENT = `(.*?)`;', content, re.DOTALL)
    if match:
        raw_text = match.group(1)
    else:
        # Fallback if it's a JSON string
        match2 = re.search(r'const TEXTBOOK_CONTENT = (.*?);\n$', content, re.DOTALL)
        if match2:
            raw_text = json.loads(match2.group(1))
        else:
            raw_text = content
            
    # Simple chunking: split by paragraphs
    paragraphs = [p.strip() for p in raw_text.split('\n\n') if len(p.strip()) > 100]
    
    # We will merge small paragraphs to form ~1000 character chunks
    current_chunk = ""
    for p in paragraphs:
        if len(current_chunk) + len(p) < 1500:
            current_chunk += p + " "
        else:
            chunks.append(current_chunk)
            current_chunk = p + " "
    if current_chunk:
        chunks.append(current_chunk)
        
    print(f"Created {len(chunks)} chunks. Generating embeddings...")
    
    # We need to use true batching to avoid 100 RPM quota
    batch_size = 20
    all_embeddings = []
    
    for i in range(0, len(chunks), batch_size):
        print(f"Embedding batch {i} to min({i+batch_size}, {len(chunks)})...")
        batch = chunks[i:i+batch_size]
        try:
            # Send the whole batch in one API call
            emb = embed_text(batch)
            all_embeddings.append(emb)
            time.sleep(2) # Small sleep between batches
        except Exception as e:
            print(f"Error embedding batch: {e}")
            time.sleep(10) # Wait 10 seconds if hit quota
            try:
                emb = embed_text(batch)
                all_embeddings.append(emb)
            except Exception as e2:
                print(f"Retry failed: {e2}")
            
    if not all_embeddings:
        return
        
    final_embeddings = np.vstack(all_embeddings)
    
    # Create FAISS index
    d = final_embeddings.shape[1]
    index = faiss.IndexFlatL2(d)
    index.add(final_embeddings)
    
    # Save to disk
    faiss.write_index(index, 'faiss_index.bin')
    with open('chunks.json', 'w', encoding='utf-8') as f:
        json.dump(chunks, f)
        
    print("FAISS index built and saved!")

def search_rag(query, k=3):
    if index is None or len(chunks) == 0:
        return ""
        
    # Embed query
    query_emb = genai.embed_content(
        model="models/gemini-embedding-2",
        content=query,
        task_type="retrieval_query"
    )
    query_vec = np.array([query_emb['embedding']], dtype=np.float32)
    
    # Search
    distances, indices = index.search(query_vec, k)
    
    results = []
    for i in indices[0]:
        if i >= 0 and i < len(chunks):
            results.append(chunks[i])
            
    return "\n\n---\n\n".join(results)

async def generate_response(userPrompt, currentState, isTurnUpdate):
    turn = currentState.get("turn", 1)
    gold = currentState.get("gold", 0)
    goods = currentState.get("goods", 0)
    inflationRate = currentState.get("inflationRate", 0)
    health = currentState.get("health", 0)
    
    if isTurnUpdate:
        if inflationRate > 200:
            return "CẢNH BÁO: Siêu lạm phát! (P = MV/Q đang mất kiểm soát)"
        if inflationRate > 50:
            return "Lạm phát đang tăng chóng mặt. Hãy sản xuất thêm hàng hóa."
        if goods < 200:
            return "Kho lương thực đang cạn kiệt!"
        return "Tình trạng ổn định."
        
    sysPrompt = f"""Bạn là Chuyên viên Phân tích Kinh tế (AI Advisor) trong trò chơi Midas Dashboard.
Tình trạng hiện tại của người chơi (Turn {turn}):
- Vàng (Tiền tệ): {gold:.1f}
- Hàng hóa (Lương thực): {goods}
- Lạm phát: {inflationRate:.1f}%
- Sức khỏe cộng đồng: {health} HP

Người chơi vừa yêu cầu hoặc hệ thống vừa yêu cầu phân tích. Trả lời bằng tiếng Việt chuyên nghiệp, ngắn gọn (2-3 câu)."""

    # RAG Search
    rag_context = search_rag(userPrompt)
    
    if rag_context:
        sysPrompt += f"""
\nSử dụng kiến thức từ các đoạn trích Giáo trình Kinh tế Chính trị Mác-Lênin sau đây để trả lời câu hỏi của người dùng:
[[TRÍCH ĐOẠN SÁCH TÌM ĐƯỢC]]
{rag_context}
[[KẾT THÚC TRÍCH ĐOẠN]]"""

    finalPrompt = sysPrompt + "\n\nYêu cầu/Câu hỏi: " + userPrompt

    # Use loop.run_in_executor to avoid blocking the async event loop with sync API call
    loop = asyncio.get_event_loop()
    def api_call():
        response = model.generate_content(finalPrompt)
        return response.text
        
    try:
        reply = await loop.run_in_executor(None, api_call)
        return reply.strip()
    except Exception as e:
        print(f"Error generating response: {e}")
        return "Lỗi kết nối AI Advisor. Vui lòng kiểm tra lại cấu hình."

# Build index on script load (or load from disk)
init_rag()
