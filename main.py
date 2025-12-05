import time, random, os

chance = 0.01
notifications = 0
counter = 0
while True:
    time.sleep(1)
    a = random.random()
    # print(a)
    counter += 1
    if a < chance:
        # print("---notify")
        # os.system("notify-send 'Reminder' 'Take a break and stretch!'")
        notifications += 1
        print(f"Notifications sent: {notifications}")
        chance = 0.01
    else:
        chance *= 1.2
        print(f"Chance increased to {chance:.4f}")
    if counter % 60 == 0:
        print(f"Running for {counter//60} minutes.")
        
