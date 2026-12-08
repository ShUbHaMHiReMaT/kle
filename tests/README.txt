ROUTINE CHECK-UP (run on this PC before every redeploy)
=======================================================
These tests run the real portfolio code on this computer with made-up
data. Nothing is sent to Google, Gemini or any student.

1. Server check (about 5 seconds):
       node tests/server.test.js

2. Screen check in Microsoft Edge (about 1 minute):
       node tests/demo-server.js          (leave this window open)
       python tests/ui_test.py            (in a second window)

Both must end with a green tick:   ✓ server: .. passed   ✓ ui: .. passed

Want to look at the app yourself with demo data?  Start the demo server and open
   http://localhost:8765/?as=ananya@demo.edu   (student)
   http://localhost:8765/?as=arjun@demo.edu    (guide)
   http://localhost:8765/?as=owner@x.edu       (HoD)

The tests folder is NOT uploaded to Apps Script.
