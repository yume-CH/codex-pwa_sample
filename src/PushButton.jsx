import React from 'react';

export default function PushButton() {
  const publicVapidKey = "BLXsy8VnTA2semNYYJb0y7vE6As-SL6o4dsAkMHOvtI9IAiMNJruybvFK4AkI__IMWNkEX5IlSstgFWnbbS3M-Y";
  const subscribeUser = async () => {
    if (!('serviceWorker' in navigator)) {
      alert('Service Workerがサポートされていません');
      return;
    }

    // Service Worker登録
    const registration = await navigator.serviceWorker.ready;

    // 通知許可を要求
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      alert('通知が許可されていません');
      return;
    }

    // Push購読
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(publicVapidKey)
    });

    console.log("✅ Subscription:", subscription);

    // サーバーに購読情報を送信
    await fetch('http://localhost:3000/send-notification', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subscription })
    });

    alert('通知を送信しました！');
  };

  return (
    <button onClick={subscribeUser} style={{ padding: '10px 20px' }}>
      🔔 通知を受け取る
    </button>
  );
}

// Base64→Uint8Array変換
function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding)
    .replace(/-/g, '+')
    .replace(/_/g, '/');
  const rawData = atob(base64);
  return Uint8Array.from([...rawData].map((char) => char.charCodeAt(0)));
}
