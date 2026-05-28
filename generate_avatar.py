"""
Install:
pip install -U google-genai pillow
"""

import os
import time
from google import genai
from google.genai import types

# =========================================
# CONFIG
# =========================================

MODEL = "veo-3.1-fast-generate-preview"

# Use ENV variable instead of hardcoding API key
API_KEY = os.getenv("GEMINI_API_KEY")

if not API_KEY:
    raise ValueError("Please set GEMINI_API_KEY environment variable.")

client = genai.Client(
    api_key=API_KEY,
    http_options={"api_version": "v1beta"},
)

video_config = types.GenerateVideosConfig(
    person_generation="allow_adult",
    aspect_ratio="16:9",
    number_of_videos=1,
    duration_seconds=8,
    resolution="720p",
)

# =========================================
# PROMPT
# =========================================

PROMPT = """
Create a hyper-realistic cinematic AI avatar video using the provided image
as the PRIMARY facial identity reference with maximum face consistency.

Scene:
Modern premium AI developer workspace with cinematic ambient lighting,
soft monitor glow, shallow depth of field, elegant bokeh background,
and luxury studio aesthetics.

Character:
Young professional AI / ML engineer wearing:
- black hoodie
- transparent glasses

Performance:
The character sits naturally facing the camera.

He says:
"Hello, I'm Jawad, an AI and Machine Learning Engineer passionate about
building intelligent AI agents, scalable AI systems, modern web experiences,
and impactful digital products. I specialize in Generative AI, autonomous
multi-agent systems, RAG architectures, and real-time AI applications.
Welcome to my portfolio."

Animation Requirements:
- Perfect lip sync
- Realistic eye blinking
- Natural breathing
- Subtle body motion
- Smooth head movement
- Cinematic facial micro expressions
- Natural hand movement

Sequence:
- Starts with calm direct eye contact
- Midway removes transparent glasses naturally
- Slight confident smile
- Wears glasses back near ending

Visual Quality:
- Ultra realistic skin texture
- Cinematic film look
- Soft shadows
- Realistic reflections on glasses
- Hoodie cloth physics
- Premium studio lighting
- Extremely high facial consistency with reference image
- Natural cinematic camera movement
"""

# =========================================
# IMAGE PATH
# =========================================

IMAGE_PATH = r"D:\Portfoilio\harsh-portfolio\public\jawad.png"

OUTPUT_PATH = r"D:\Portfoilio\harsh-portfolio\public\intro.mp4"


def generate():

    image_bytes = None

    try:
        print("Loading facial reference image...")

        with open(IMAGE_PATH, "rb") as f:
            image_bytes = f.read()

        print(f"Loaded image successfully ({len(image_bytes)} bytes)")

    except Exception as e:
        print(f"Image loading failed: {e}")
        return

    try:

        print("\nStarting Veo video generation...\n")

        source = types.GenerateVideosSource(
            prompt=PROMPT,
            image=types.Image(
                image_bytes=image_bytes,
                mime_type="image/png",
            ),
        )

        operation = client.models.generate_videos(
            model=MODEL,
            source=source,
            config=video_config,
        )

        print(f"Operation started: {operation.name}")

        # =========================================
        # WAIT FOR GENERATION
        # =========================================

        while not operation.done:

            print("Generating video... waiting 15 seconds")

            time.sleep(15)

            operation = client.operations.get(operation)

        # =========================================
        # CHECK ERRORS
        # =========================================

        if operation.error:
            print(f"Generation failed: {operation.error}")
            return

        result = operation.result

        if not result or not result.generated_videos:
            print("No video generated.")
            return

        generated_video = result.generated_videos[0]

        print("Downloading generated video...")

        video_file = client.files.download(
            file=generated_video.video
        )

        # Save manually
        with open(OUTPUT_PATH, "wb") as f:
            f.write(video_file)

        print(f"\nSUCCESS!")
        print(f"Saved video to:\n{OUTPUT_PATH}")

    except Exception as e:
        print(f"\nGeneration error:\n{e}")


if __name__ == "__main__":
    generate()