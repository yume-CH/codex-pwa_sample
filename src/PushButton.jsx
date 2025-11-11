import React from 'react';

export default function PushButton() {
  const publicVapidKey = 'BLXsy8VnTA2semNYYJb0y7vE6As-SL6o4dsAkMHOvtI9IAiMNJruybvFK4AkI__IMWNkEX5IlSstgFWnbbS3M-Y';

  const subscribeUser = async () => {
    try {
      if (!('serviceWorker' in navigator)) {
        alert('???????Service Worker?????????');
        return;
      }

      const registration = await navigator.serviceWorker.ready;
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        alert('????????????');
        return;
      }

      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicVapidKey)
      });
      console.log('Subscription:', subscription);

      const response = await fetch('http://localhost:3000/send-notification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscription })
      });

      const responseText = await response.text();
      let responseJson;
      try {
        responseJson = responseText ? JSON.parse(responseText) : undefined;
      } catch (error) {
        console.warn('Response body is not valid JSON', responseText);
      }

      if (!response.ok) {
        const message = responseJson?.message || response.statusText || 'Unknown server error';
        throw new Error(`${message} (status ${response.status})`);
      }

      alert(`???????????\nPush service status: ${responseJson?.pushServiceResponse?.statusCode ?? 'unknown'}`);
    } catch (error) {
      console.error('Push subscription/send failed', error);
      alert(`????????????: ${error.message}`);
    }
  };

  return (
    <button onClick={subscribeUser} style={{ padding: '10px 20px' }}>
      ?? ???????
    </button>
  );
}

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = atob(base64);
  return Uint8Array.from([...rawData].map((char) => char.charCodeAt(0)));
}
