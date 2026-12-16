// Edit this file before sharing the page with residents.
//
// prices          Rupees for each pack size, in grams. Only these sizes can be ordered.
// upiId           UPI ID that receives the payment.
// payeeName       Name shown in the resident's UPI app.
// appsScriptUrl   Web app URL from the Google Sheet script. It ends in /exec.
// collectionNote  Where residents collect the paneer.
// whatsappNumber     Mobile number that receives each order on WhatsApp.
// whatsappGroupName  Kept for reference. Orders are sent to whatsappNumber.
// whatsappGroupUrl   Optional invite link: https://chat.whatsapp.com/...
//
// Order email is sent by the Google Sheet script, not by this page.
// Change the address in NOTIFY.to at the top of google-apps-script/Code.gs,
// or on the Settings tab key notifyEmail. Current addresses:
// gentlemenpaneeremaildl@googlegroups.com and gs7876.bksc@gmail.com

export const CONFIG = {
  societyName: 'Sparkle Realty',
  collectionNote: 'Please pick up the paneer from the security desk at Sparkle Realty main gate.',
  prices: {
    'Malai Paneer': {
      100: 90,
      200: 180,
      250: 220,
      300: 260,
      400: 340,
      500: 420,
      750: 630,
      1000: 840,
    },
    'Low Fat Paneer': {
      100: 95,
      200: 190,
      250: 235,
      300: 280,
      400: 370,
      500: 460,
      750: 690,
      1000: 920,
    },
  },
  upiId: '8050018618@ptsbi',
  payeeName: 'Sparkle Realty Paneer',
  appsScriptUrl: 'https://script.google.com/macros/s/AKfycbzyzLuCN1tkf0ONkGcwBKna7y5CBYqKI8m1JDKWNV5sDoRF4EjbNhrOGLG1gWgQM9k6zg/exec',
  whatsappNumber: '8050018618',
  whatsappGroupName: 'PannerOrdersRecord',
  whatsappGroupUrl: 'https://chat.whatsapp.com/JPKZZSMDGr0DNulQhNcja5',
};
