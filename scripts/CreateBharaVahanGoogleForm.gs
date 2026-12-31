/**
 * Lazy Google Form setup for BharaVahan inquiry form (run once in your Google account).
 *
 * 1. Open https://script.google.com → New project
 * 2. Paste this entire file (replace default code)
 * 3. Run createBharaVahanInquiryForm → Allow permissions
 * 4. View → Logs (or Execution log) — copy the block into src/config/site.ts
 * 5. Open the form link in the log and click Publish if Google asks
 */
function createBharaVahanInquiryForm() {
  var form = FormApp.create('BharaVahan — Car rental inquiry');
  form.setDescription('Trip inquiry from bharavahan.com. We reply on WhatsApp / phone.');
  form.setConfirmationMessage('Thank you! BharaVahan will contact you soon.');
  form.setAllowResponseEdits(false);
  form.setCollectEmail(false);

  var name = form.addTextItem().setTitle('Full name').setRequired(true);
  var phone = form.addTextItem().setTitle('Phone').setRequired(true);
  var email = form.addTextItem().setTitle('Email').setRequired(false);
  var pickup = form.addDateItem().setTitle('Pickup date').setRequired(true);
  var returnDate = form.addDateItem().setTitle('Return date').setRequired(true);
  var car = form
    .addListItem()
    .setTitle('Car preference')
    .setChoiceValues(['Hatchback', 'Sedan', 'SUV', 'Premium / Innova'])
    .setRequired(true);
  var trip = form
    .addListItem()
    .setTitle('Trip type')
    .setChoiceValues(['Self-drive', 'Chauffeur', 'Airport transfer', 'Outstation'])
    .setRequired(true);
  var message = form.addParagraphTextItem().setTitle('Message').setRequired(false);

  var publishedUrl = form.getPublishedUrl();
  var formId = publishedUrl.match(/\/d\/e\/([^/]+)\//);
  formId = formId ? formId[1] : '(open form → Send → link → copy ID from URL)';

  var config =
    '\n=== Paste into src/config/site.ts → googleForm ===\n\n' +
    'formId: \'' +
    formId +
    '\',\n' +
    'entries: {\n' +
    "  name: 'entry." +
    name.getId() +
    "',\n" +
    "  phone: 'entry." +
    phone.getId() +
    "',\n" +
    "  email: 'entry." +
    email.getId() +
    "',\n" +
    "  pickupDate: 'entry." +
    pickup.getId() +
    "',\n" +
    "  returnDate: 'entry." +
    returnDate.getId() +
    "',\n" +
    "  carType: 'entry." +
    car.getId() +
    "',\n" +
    "  tripType: 'entry." +
    trip.getId() +
    "',\n" +
    "  message: 'entry." +
    message.getId() +
    "',\n" +
    '},\n\n' +
    'Form edit URL: ' +
    form.getEditUrl() +
    '\n' +
    'Published URL: ' +
    publishedUrl +
    '\n';

  Logger.log(config);

  // Optional: email you when someone submits (uses the Google account that ran this script).
  ScriptApp.newTrigger('onBharaVahanFormSubmit')
    .forForm(form)
    .onFormSubmit()
    .create();
}

/** Emails form owner on each response (install via trigger above). */
function onBharaVahanFormSubmit(e) {
  var ownerEmail = Session.getActiveUser().getEmail();
  if (!ownerEmail) return;
  var itemResponses = e.response.getItemResponses();
  var body = itemResponses
    .map(function (r) {
      return r.getItem().getTitle() + ': ' + r.getResponse();
    })
    .join('\n');
  MailApp.sendEmail(ownerEmail, 'BharaVahan inquiry — new response', body);
}