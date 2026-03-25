from fastapi import FastAPI, UploadFile, File
import shutil
import os

from app.extractor import extract_text
from app.parser import extract_student_info, extract_sgpa

app = FastAPI()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    file_path = os.path.join(UPLOAD_DIR, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Extract text
    text = extract_text(file_path)

    # Parse
    student = extract_student_info(text)
    sgpa = extract_sgpa(text)

    return {
        "student": student,
        "sgpa": sgpa
    }