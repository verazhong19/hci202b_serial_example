int buttonPin = 3;
bool buttonState = LOW;
bool lastButtonState = LOW;

void setup() {
  Serial.begin(9600);
  pinMode(buttonPin, INPUT);
}

void loop() {
  buttonState = digitalRead(buttonPin);
  if (buttonState == HIGH && lastButtonState == LOW) {
    Serial.println("button pressed");
  }
  lastButtonState = buttonState;

}