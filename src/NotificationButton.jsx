import React from 'react';

export default function NotificationButton() {
  const requestPermission = async () => {
    if (!('Notification' in window)) {
      alert('このブラウザは通知に対応していません。');
      return;
    }

    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      new Notification('通知が有効になりました 🎉', {
        body: 'これでPWA通知が届くようになります。',
      });
    } else {
      alert('通知が許可されませんでした。');
    }
  };

  return (
    <button onClick={requestPermission} style={{ padding: '10px 20px' }}>
      通知を有効にする
    </button>
  );
}
