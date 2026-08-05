import sys
import io

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

import asyncio
from rag_service import generate_response

async def test():
    # Test 1: Greetings (should not include heavy RAG text)
    print("Test 1: Khởi động")
    resp1 = await generate_response(
        userPrompt="Chào cố vấn",
        currentState={"round": 1, "goldReserves": 100, "money": 100, "output": 100, "price": 100, "trust": 100, "living": 100},
        isTurnUpdate=False
    )
    print("AI:", resp1)
    print("-" * 40)

    # Test 2: Economic question related to decision
    print("Test 2: Câu hỏi kinh tế")
    resp2 = await generate_response(
        userPrompt="Tại sao ta in thêm tiền mà dân lại nghèo đi? Ta đã chọn in tiền cứu trợ ở vòng 1.",
        currentState={
            "round": 2, 
            "goldReserves": 100, "money": 200, "output": 100, "price": 200, "trust": 50, "living": 50,
            "kingdomTitle": "Vua Khất Thực",
            "decisionLog": [
                {
                    "round": "Khởi đầu",
                    "choice": "Phát tiền cứu trợ khẩn cấp",
                    "concept": "Lạm phát và Cung tiền",
                    "deltas": {"money": 100, "price": 100, "trust": -50}
                }
            ]
        },
        isTurnUpdate=False
    )
    print("AI:", resp2)

if __name__ == "__main__":
    asyncio.run(test())
