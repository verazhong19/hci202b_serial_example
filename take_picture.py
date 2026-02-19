#pip install opencv-python first
import cv2
from datetime import datetime
import time

def take_picture():
    cap = cv2.VideoCapture(0)

    if not cap.isOpened():
        print("Error: Could not open webcam.")
        return

    # Let camera auto-adjust
    print("Warming up camera...")
    for _ in range(30):   # grab 30 frames
        cap.read()
        time.sleep(0.05)

    ret, frame = cap.read()

    if not ret:
        print("Error: Could not read frame.")
        cap.release()
        return

    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    filename = f"webcam_{timestamp}.jpg"

    cv2.imwrite(filename, frame)
    print(f"Saved {filename}")

    cap.release()

take_picture()
