import express from 'express';
import webpush from 'web-push';
import bodyParser from 'body-parser';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(bodyParser.json());

const vapidKeys = {
  publicKey: 'BLXsy8VnTA2semNYYJb0y7vE6As-SL6o4dsAkMHOvtI9IAiMNJruybvFK4AkI__IMWNkEX5IlSstgFWnbbS3M-Y',
  privateKey: 'Dp4m07FyjVbkYJWpaFqJOA_wU1Pvt8wSi_ooPj-vGR4'
};

webpush.setVapidDetails(
  'mailto:example@yourdomain.com',
  vapidKeys.publicKey,
  vapidKeys.privateKey
);

app.post('/send-notification', async (req, res) => {
  const { subscription } = req.body || {};
  if (!subscription || !subscription.endpoint) {
    return res.status(400).json({ message: 'subscription is missing' });
  }

  const payload = JSON.stringify({
    title: '??????',
    body: 'Node.js???????????????'
  });

  try {
    const response = await webpush.sendNotification(subscription, payload);
    const logMessage = `[push] success ${subscription.endpoint} status:${response.statusCode}`;
    console.log(logMessage);

    res.status(201).json({
      message: '???????????',
      pushServiceResponse: {
        statusCode: response.statusCode,
        headers: response.headers,
        body: response.body?.toString()
      }
    });
  } catch (error) {
    const errorBody = error.body ? error.body.toString() : undefined;
    console.error('[push] error', {
      statusCode: error.statusCode,
      headers: error.headers,
      body: errorBody,
      stack: error.stack
    });

    res.status(500).json({
      message: '????????????',
      statusCode: error.statusCode,
      body: errorBody
    });
  }
});

app.listen(3000, () => console.log('?? Server running on http://localhost:3000'));
