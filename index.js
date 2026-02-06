const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const app = express().use(bodyParser.json());

// আপনার দেওয়া টোকেনটি এখানে বসানো হয়েছে
const PAGE_ACCESS_TOKEN = "EAAM9cGEeQIkBQutFXKz4iaRwLXvc6iZCYMVtZCeoMi15HS8o06crGuC3GzRV2EZA3tFlNINaxKecThYa1ZBjuyn03ekCyLI0WIrmW67yw0QC7ZC6VcEnzoAQYGDyYuMlfTT5qh5pAQq7I4ANL1y2t96kYad7ZBvVfMGxzWzr00844I9abLiU9rqZAzuH2HRpPeaIV1Yvc3mmhG5pKA1wjfnpfxbpSZB3MRpNPxXWyAMZBYryOXIB4d5WZC9RpjoH7mdsrtNQB5PauZCHWsBLZCCuHUncXX4ZBprTNdsPQ293mEeRZBkwZDZD"; 

// এটি আপনার ভেরিফাই পাসওয়ার্ড (ফেসবুকে সেট করার সময় লাগবে)
const VERIFY_TOKEN = "RONI_BOT_2026"; 

// ফেসবুক ভেরিফিকেশন চেক
app.get('/webhook', (req, res) => {
  let mode = req.query['hub.mode'];
  let token = req.query['hub.verify_token'];
  let challenge = req.query['hub.challenge'];

  if (mode && token) {
    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
      console.log('WEBHOOK_VERIFIED');
      res.status(200).send(challenge);
    } else {
      res.sendStatus(403);      
    }
  }
});

// মেসেজ রিসিভ এবং রিপ্লাই দেওয়া
app.post('/webhook', (req, res) => {
  let body = req.body;

  if (body.object === 'page') {
    body.entry.forEach(function(entry) {
      let webhook_event = entry.messaging[0];
      let sender_psid = webhook_event.sender.id;

      if (webhook_event.message && webhook_event.message.text) {
        let received_text = webhook_event.message.text;
        
        // বট এখানে উত্তর দিচ্ছে
        let response_text = `আপনি বলেছেন: "${received_text}"। আমি Ro Ni-এর বট, আপনাকে সাহায্য করতে প্রস্তুত!`;
        sendReply(sender_psid, response_text);
      }
    });
    res.status(200).send('EVENT_RECEIVED');
  } else {
    res.sendStatus(404);
  }
});

// রিপ্লাই পাঠানোর ফাংশন
function sendReply(psid, text) {
  axios.post(`https://graph.facebook.com/v21.0/me/messages?access_token=${PAGE_ACCESS_TOKEN}`, {
    recipient: { id: psid },
    message: { text: text }
  }).catch(err => console.log("Error sending message: " + err));
}

const PORT = process.env.PORT || 1337;
app.listen(PORT, () => console.log(`বট এখন পোর্ট ${PORT}-এ সচল!`));
