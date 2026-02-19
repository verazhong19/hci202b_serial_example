import serial
import runpy

# replace '/dev/cu.usbmodem101' with the actual port your device is connected to
serial_port = serial.Serial('/dev/cu.usbmodem101', 9600)

while True:
    line = serial_port.readline().decode('utf-8').strip()
    #line = float(serial_port.readline().decode('utf-8').strip())  # if using analog data
    #if line < 10:
    if line == 'button pressed':
        print('Button was pressed! Running the script...')
        #replace 'sea_lion.py' with the path to the script you want to run
        runpy.run_path('take_picture.py')
        print('Script execution completed.')
        break
