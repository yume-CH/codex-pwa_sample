// server/server.js
import express from 'express';
import webpush from 'web-push';
import bodyParser from 'body-parser';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 1️⃣ VAPIDキーを1回だけ作成して保存する
// const vapidKeys = webpush.generateVAPIDKeys();
// console.log(vapidKeys);

const vapidKeys = {
publicKey: 'BLXsy8VnTA2semNYYJb0y7vE6As-SL6o4dsAkMHOvtI9IAiMNJruybvFK4AkI__IMWNkEX5IlSstgFWnbbS3M-Y',
privateKey: 'Dp4m07FyjVbkYJWpaFqJOA_wU1Pvt8wSi_ooPj-vGR4'
};

webpush.setVapidDetails(
  'mailto:example@yourdomain.com',
  vapidKeys.publicKey,
  vapidKeys.privateKey
);

// 2️⃣ 通知送信用API
app.post('/send-notification', async (req, res) => {
  const { subscription } = req.body;

  const payload = JSON.stringify({
    title: 'サーバー通知',
    body: 'Node.jsサーバーから送られた通知です！',
  });

  try {
    await webpush.sendNotification(subscription, payload);
    res.status(201).json({ message: '通知を送信しました！' });
  } catch (error) {
    console.error('通知エラー:', error);
    res.sendStatus(500);
  }
});

app.listen(3000, () => console.log('🚀 Server running on http://localhost:3000'));
