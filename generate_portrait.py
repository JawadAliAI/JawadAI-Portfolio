"""
Generates a cinematic 3D stylized portrait using the real face as reference,
then chains into video generation via generate_avatar.py.

pip install google-genai pillow
"""
import os
import sys
from google import genai
from google.genai import types

API_KEY = os.environ.get("GEMINI_API_KEY")
if not API_KEY:
    raise ValueError("Please set GEMINI_API_KEY environment variable.")

client = genai.Client(api_key=API_KEY)

REAL_PHOTO_PATH = "D:\\Portfoilio\\Jawad_Ali_Yousafzai_ID.jpeg"
OUTPUT_PATH     = "D:\\Portfoilio\\harsh-portfolio\\public\\jawad.png"

PORTRAIT_PROMPT = (
    "Create a cinematic 3D stylized portrait using the uploaded image as the exact face and identity reference. "
    "The generated character must look like the SAME real person from the uploaded image — preserve facial structure, "
    "hairstyle, beard, skin tone, eye shape, expression, and overall identity with high facial consistency.\n\n"
    "Scene Setup: A cozy modern developer workspace at night with warm cinematic lighting. The person is sitting "
    "centered at a desk facing the camera with hands calmly placed together on the table. Background includes wooden "
    "bookshelves filled with books and small cute figurines, soft ambient shadows, desk lamps glowing with warm orange "
    "light, and a large monitor showing futuristic UI/dashboard elements. Include a laptop on the left side of the "
    "frame and a coffee mug on the desk.\n\n"
    "Outfit: Keep the exact same black hoodie style from the uploaded image. Preserve folds, fabric texture, and "
    "realistic hoodie appearance.\n\n"
    "Style: Pixar-style modern animated realism mixed with cinematic 3D illustration. Ultra detailed skin shading, "
    "realistic glasses reflections, soft depth of field, subtle bloom lighting, volumetric warm light, cozy "
    "atmosphere, highly polished rendering, sharp face details.\n\n"
    "Camera & Lighting: Medium shot, centered framing, eye-level angle, symmetrical composition, 35mm cinematic lens "
    "look. Warm orange practical lamps mixed with subtle cool blue monitor light."
)


def generate_portrait():
    print("Reading real face reference image...")
    with open(REAL_PHOTO_PATH, "rb") as f:
        image_bytes = f.read()
    print(f"Loaded: {REAL_PHOTO_PATH} ({len(image_bytes):,} bytes)")

    print("\nGenerating stylized portrait via Gemini Flash image generation...")

    response = client.models.generate_content(
        model="gemini-3.1-flash-image",
        contents=[
            types.Part.from_bytes(data=image_bytes, mime_type="image/jpeg"),
            types.Part.from_text(text=PORTRAIT_PROMPT),
        ],
        config=types.GenerateContentConfig(
            response_modalities=["IMAGE", "TEXT"],
        ),
    )

    # Extract image bytes from response
    image_data = None
    for part in response.candidates[0].content.parts:
        if part.inline_data is not None:
            image_data = part.inline_data.data
            break

    if not image_data:
        print("ERROR: No image returned. Response text:")
        for part in response.candidates[0].content.parts:
            if hasattr(part, 'text') and part.text:
                print(part.text)
        sys.exit(1)

    print("Portrait generated successfully.")

    with open(OUTPUT_PATH, "wb") as f:
        f.write(image_data)
    print(f"Saved portrait to: {OUTPUT_PATH}")


def generate_video():
    print("\n--- Chaining into video generation ---")
    import subprocess
    result = subprocess.run(
        ["python", "generate_avatar.py"],
        cwd="D:\\Portfoilio\\harsh-portfolio",
        env={**os.environ, "GEMINI_API_KEY": API_KEY},
    )
    if result.returncode != 0:
        print("Video generation failed.")
        sys.exit(1)
    print("Video generation complete.")


if __name__ == "__main__":
    generate_portrait()
    generate_video()
