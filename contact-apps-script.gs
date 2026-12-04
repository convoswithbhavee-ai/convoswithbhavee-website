/** Example Google Apps Script POST endpoint for the website contact form.
 * Deploy as a Web App executing as the authorized podcast email account.
 * This form endpoint is PUBLIC. Add Turnstile/rate-limiting via a backend before widespread promotion.
 */
function doPost(e) {
  var p = (e && e.parameter) || {};
  var name = String(p.name || '').trim().slice(0,150);
  var email = String(p.email || '').trim().slice(0,200);
  var subject = String(p.subject || '').trim().slice(0,150);
  var message = String(p.message || '').trim().slice(0,4000);
  var trap = String(p.website || '');
  var consent = String(p.consent || '');
  if (trap || !name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !subject || !message || consent !== 'yes') {
    return HtmlService.createHtmlOutput('<p>Unable to process this message. Please return to the form and check your entries.</p>');
  }
  try {
    MailApp.sendEmail({
      to: 'convoswithbhavee@gmail.com',
      subject: '[Website contact] ' + subject.replace(/[\r\n]/g, ' '),
      body: 'Name: ' + name + '\nEmail: ' + email + '\nSubject: ' + subject + '\n\n' + message,
      replyTo: email
    });
    return HtmlService.createHtmlOutput('<!doctype html><html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:Georgia,serif;background:#faf6f1;color:#2d211d;text-align:center;padding:12vh 24px"><h1>Thank you for reaching out.</h1><p>Your message was submitted successfully.</p><a href="https://convoswithbhavee.com/contact">Return to Convos with Bhavee</a></body></html>');
  } catch (error) {
    console.error(error);
    return HtmlService.createHtmlOutput('<p>Delivery failed. Please email convoswithbhavee@gmail.com directly.</p>');
  }
}
