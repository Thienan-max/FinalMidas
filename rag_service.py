import os
import json
import faiss
import numpy as np
from dotenv import load_dotenv
import time
import asyncio
import google.generativeai as genai

load_dotenv()
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

# RAG DB variables
index = None
chunks = []

def embed_text(text_chunks):
    # Call Gemini Embedding API
    result = genai.embed_content(
        model="models/gemini-embedding-001",
        content=text_chunks,
        task_type="retrieval_document",
        output_dimensionality=768
    )
    return np.array(result['embedding'], dtype=np.float32)

def init_rag():
    global index, chunks
    if os.path.exists('faiss_index.bin') and os.path.exists('chunks.json'):
        print("Loading existing FAISS index...")
        index = faiss.read_index('faiss_index.bin')
        with open('chunks.json', 'r', encoding='utf-8') as f:
            chunks = json.load(f)
        return
        
    print("Building FAISS index from textbook using Gemini...")
    textbook_path = "extracted_docx.md"
    if not os.path.exists(textbook_path):
        print("Textbook not found!")
        return
        
    with open(textbook_path, 'r', encoding='utf-8') as f:
        raw_text = f.read()
            
    paragraphs = [p.strip() for p in raw_text.split('\n\n') if len(p.strip()) > 100]
    
    current_chunk = ""
    OVERLAP_CHARS = 180
    for p in paragraphs:
        if len(current_chunk) + len(p) < 1500:
            current_chunk += p + " "
        else:
            chunks.append(current_chunk)
            overlap = current_chunk[-OVERLAP_CHARS:] if len(current_chunk) > OVERLAP_CHARS else current_chunk
            current_chunk = overlap + " " + p + " "
    if current_chunk:
        chunks.append(current_chunk)
        
    chunks = [c.strip() for c in chunks if c.strip()]
    print(f"Created {len(chunks)} chunks. Generating embeddings...")
    
    batch_size = 90
    all_embeddings = []
    
    for i in range(0, len(chunks), batch_size):
        print(f"Embedding batch {i} to min({i+batch_size}, {len(chunks)})...")
        batch = chunks[i:i+batch_size]
        try:
            emb = embed_text(batch)
            all_embeddings.append(emb)
            time.sleep(2)
        except Exception as e:
            print(f"Error embedding batch: {e}")
            time.sleep(10)
            try:
                emb = embed_text(batch)
                all_embeddings.append(emb)
            except Exception as e2:
                print(f"Retry failed: {e2}")
            
    if not all_embeddings:
        return
        
    final_embeddings = np.vstack(all_embeddings)
    
    d = final_embeddings.shape[1]
    index = faiss.IndexFlatL2(d)
    index.add(final_embeddings)
    
    faiss.write_index(index, 'faiss_index.bin')
    with open('chunks.json', 'w', encoding='utf-8') as f:
        json.dump(chunks, f)
        
    print("FAISS index built and saved!")

def search_rag(query, k=3, threshold=0.8):
    if index is None or len(chunks) == 0:
        return ""
        
    try:
        result = genai.embed_content(
            model="models/gemini-embedding-001",
            content=query,
            task_type="retrieval_query",
            output_dimensionality=768
        )
        query_vec = np.array([result['embedding']], dtype=np.float32)
        
        distances, indices = index.search(query_vec, k)
        
        results = []
        for dist, idx in zip(distances[0], indices[0]):
            if idx >= 0 and idx < len(chunks) and dist < threshold:
                results.append(chunks[idx])
                
        return "\n\n---\n\n".join(results)
    except Exception as e:
        print(f"Error in search_rag: {e}")
        return ""

async def generate_response(userPrompt, currentState, isTurnUpdate):
    turn = currentState.get("round", 1)
    gold_reserves = currentState.get("goldReserves", 0)
    money = currentState.get("money", 0)
    output = currentState.get("output", 0)
    price = currentState.get("price", 100)
    trust = currentState.get("trust", 100)
    living = currentState.get("living", 100)
    kingdom_title = currentState.get("kingdomTitle", "")
    decision_log = currentState.get("decisionLog", [])
    
    if isTurnUpdate:
        if price > 200:
            return "CẢNH BÁO: Mức giá đang tăng quá cao! (Lạm phát nghiêm trọng)"
        if output < 500:
            return "Sản lượng đang sụt giảm! Nền kinh tế đình trệ."
        if trust < 40:
            return "Người dân đang mất niềm tin vào triều đình!"
        return "Tình trạng ổn định."
        
    sysPrompt = f"""Bạn là Cố vấn Hoàng gia AI trong trò chơi mô phỏng kinh tế "Nghịch Lý Midas".
Cốt truyện: Bạn đóng vai một người thầy già dặn (như Silenus), đã từng chứng kiến bi kịch vua Midas vô tình biến con gái thành vàng. Midas sau đó đã gột rửa lời nguyền tại sông Pactolus. Giờ đây, không còn phép thuật, ngài trị vì một vương quốc đang đối mặt với khủng hoảng kinh tế. Trách nhiệm của bạn là phân tích các quyết định của ngài, liên hệ với bài học quá khứ.
Giọng điệu: Hoàng gia, thấu hiểu, uyên bác, đôi khi nhắc nhở nhẹ nhàng về sai lầm năm xưa. Ngắn gọn, không giáo điều.

Tình trạng vương quốc:
- Vòng hiện tại: {turn}/4
- Dự trữ vàng: {gold_reserves:.1f} oz
- Lượng tiền lưu hành: {money:.1f}
- Sản lượng hàng hóa: {output:.1f}
- Mức giá (Lạm phát): {price:.1f} (Chuẩn 100)
- Niềm tin dân chúng: {trust:.1f}%
- Đời sống (Sức mua thực tế): {living:.1f} (Chuẩn 100)"""

    if kingdom_title:
        sysPrompt += f"\n\nDanh hiệu vương quốc hiện tại: {kingdom_title}"

    if decision_log:
        log_lines = []
        for i, d in enumerate(decision_log, 1):
            log_lines.append(
                f"Vòng {i} ({d.get('round','')}): chọn \"{d.get('choice','')}\" "
                f"— nguyên lý: {d.get('concept','')} — tác động: {d.get('deltas',{})}"
            )
        sysPrompt += "\n\nNhật ký quyết định của người chơi:\n" + "\n".join(log_lines)

    sysPrompt += "\n\nBạn có nhiệm vụ giải thích các quy luật kinh tế vĩ mô cơ bản dựa trên các quyết định của người chơi. Trả lời bằng tiếng Việt, phong cách hoàng gia, thông thái, ngắn gọn (2-3 câu)."

    rag_context = search_rag(userPrompt)
    
    if rag_context:
        sysPrompt += f"""\n\nSử dụng kiến thức từ các đoạn trích Giáo trình Kinh tế Chính trị Mác-Lênin sau đây để trả lời câu hỏi của người dùng:
[[TRÍCH ĐOẠN SÁCH TÌM ĐƯỢC]]
{rag_context}
[[KẾT THÚC TRÍCH ĐOẠN]]"""

    loop = asyncio.get_event_loop()
    def api_call():
        model = genai.GenerativeModel('gemini-flash-latest', system_instruction=sysPrompt)
        response = model.generate_content(
            userPrompt,
            generation_config={"max_output_tokens": 300, "temperature": 0.7}
        )
        return response.text
        
    try:
        reply = await loop.run_in_executor(None, api_call)
        return reply.strip()
    except Exception as e:
        print(f"Error generating response: {e}")
        err_str = str(e).lower()
        if 'api key' in err_str or 'api_key' in err_str or '401' in err_str or 'unauthorized' in err_str or '403' in err_str:
            return "Lỗi: API Key của Google Gemini không hợp lệ hoặc chưa được thiết lập đúng. Bệ hạ vui lòng kiểm tra lại."
        return f"Lỗi kết nối AI Advisor (Gemini). Bệ hạ vui lòng kiểm tra lại cấu hình."

# Build index on script load (or load from disk)
init_rag()
