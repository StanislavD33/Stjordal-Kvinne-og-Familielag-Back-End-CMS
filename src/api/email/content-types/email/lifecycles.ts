export default {
  async afterCreate(event: { result: any }) {
    const result = event?.result;
    if (!result) return;

    console.log("email sent");
    console.log("afterCreate fired", new Date().toISOString());

    try {
      await strapi.service('plugin::email.email').send({
        to: 'stas.mihno33@gmail.com',
        from: 'stas.mihno33@gmail.com',
        subject: 'Nytt kontakt oss skjema melding',
        text: `
          Nytt melding fra web side:
          Navn: ${result.name}
          Epost: ${result.email} 
          Melding: ${result.message}
        `,
        html: `
          <h3>New message</h3>
          <p><b>Name:</b> ${result.name}</p>
          <p><b>Email:</b> ${result.email}</p>
          <p>${result.message}</p>
        `
      });
    } catch (err) {
      strapi.log.error(err);
    }
  },
};