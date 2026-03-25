# app/parser.py
import re

def extract_student_info(text):
    name = re.search(r"Name:\s*(.*)", text)
    roll = re.search(r"Roll:\s*(.*)", text)

    return {
        "name": name.group(1).strip() if name else "",
        "roll": roll.group(1).strip() if roll else ""
    }


def extract_sgpa(text):
    sgpa = re.search(r"SGPA:\s*(\d+\.?\d*)", text)
    return float(sgpa.group(1)) if sgpa else 0