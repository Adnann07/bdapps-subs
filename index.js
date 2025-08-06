const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3000;

app.post('/send-sms', async (req, res) => {
  const { address, message } = req.body;

  try {
    const response = await axios.post(
      'https://developer.bdapps.com/sms/send',
      {
        applicationId: process.env.APP_ID,
        password: process.env.PASSWORD,
        version: "1.0",
        destinationAddress: `tel:${address}`,
        message,
      }
    );

    res.json({ success: true, data: response.data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(PORT, () => console.log(`✅ BDApps API running on ${PORT}`));
