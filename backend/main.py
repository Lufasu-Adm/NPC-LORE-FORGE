from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
import os
import json
import urllib.parse
from dotenv import load_dotenv
from openai import OpenAI
import httpx

# Load .env
load_dotenv()

app = FastAPI()

# Setup CORS 
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Inisialisasi Groq Client (OpenAI-compatible)
client = OpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1",
)

# Format Data Input 
class NPCRequest(BaseModel):
    prompt: str

@app.post("/api/generate-npc")
async def generate_npc(request: NPCRequest):
    try:
        # System Prompt 
        system_prompt = """
        Kamu adalah Game Master RPG yang ahli. Buat profil karakter NPC berdasarkan input pengguna.
        WAJIB membalas HANYA dengan format JSON valid tanpa tambahan teks markdown lain.
        Struktur JSON yang wajib digunakan:
        {
            "nama": "Nama karakter yang unik",
            "sifat": "Kepribadian utamanya",
            "senjata": "Senjata atau alat khas yang dibawa",
            "latar_belakang": "Satu paragraf singkat latar belakangnya",
            "image_prompt": "Deskripsi visual karakter yang detail dalam bahasa Inggris (maksimal 15 kata). Contoh: A mysterious elven merchant wearing a dark cloak, realistic fantasy style"
        }
        """

        # Memanggil API Groq (Format OpenAI-compatible)
        chat_completion = client.chat.completions.create(
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": request.prompt}
            ],
            model="llama-3.1-8b-instant", 
            temperature=0.7,
            response_format={"type": "json_object"} 
        )

        # Mengambil hasil JSON dari Groq
        npc_data = json.loads(chat_completion.choices[0].message.content)

        # Memproses Teks ke Gambar (Menggunakan Pollinations.ai)
        encoded_image_prompt = urllib.parse.quote(npc_data["image_prompt"])
        pollinations_url = f"https://image.pollinations.ai/prompt/{encoded_image_prompt}?width=512&height=512&nologo=true"

        # Debug print
        print(f"Image Prompt: {npc_data['image_prompt']}")
        print(f"Encoded Prompt: {encoded_image_prompt}")
        print(f"Generated Image URL: {pollinations_url}")

        # proxy URL untuk bypass CORS
        proxy_image_url = f"http://localhost:8000/api/proxy-image?url={urllib.parse.quote(pollinations_url, safe='')}"

        # Menambahkan URL gambar (proxy) ke data NPC
        npc_data["image_url"] = proxy_image_url

        return npc_data

    except Exception as e:
        print(f"ERROR: {str(e)}") 
        import traceback
        traceback.print_exc()  
        raise HTTPException(status_code=500, detail=str(e))

# Cek apakah server hidup
@app.get("/")
def read_root():
    return {"status": "Aman"}

# Endpoint untuk proxy image (bypass CORS)
@app.get("/api/proxy-image")
async def proxy_image(url: str):
    """Proxy image dari external service untuk bypass CORS"""
    try:
        async with httpx.AsyncClient() as client_http:
            response = await client_http.get(url, timeout=30)
            response.raise_for_status()
            
            return StreamingResponse(
                iter([response.content]),
                media_type=response.headers.get("content-type", "image/png")
            )
    except Exception as e:
        print(f"Proxy image error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to fetch image: {str(e)}")

# Run server
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)