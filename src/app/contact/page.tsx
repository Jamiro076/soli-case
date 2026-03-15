"use client";

export default function ContactPage() {
  return (
    <main className="contact-page">
      <div className="container">
        <h1 className="contact-page__title">Contact</h1>
        <p className="contact-page__intro">
          Elke situatie vraagt eerst om een goed beeld van wat er speelt.
          Neem gerust contact op om te bespreken wat passend kan zijn.
        </p>

        <div className="contact-card">
          <h2 className="contact-card__heading">Vertel kort wat er speelt</h2>
          <form
            className="contact-form"
            onSubmit={(e) => e.preventDefault()}
            noValidate
          >
            <div className="contact-fields">
              <div className="contact-field">
                <label htmlFor="contact-naam">Naam</label>
                <input
                  id="contact-naam"
                  type="text"
                  name="naam"
                  autoComplete="name"
                  aria-label="Naam"
                />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-telefoon">Telefoon</label>
                <input
                  id="contact-telefoon"
                  type="tel"
                  name="telefoon"
                  autoComplete="tel"
                  aria-label="Telefoon"
                />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-bericht">Bericht</label>
                <textarea
                  id="contact-bericht"
                  name="bericht"
                  rows={5}
                  aria-label="Bericht"
                />
              </div>
            </div>
            <button type="submit" className="contact-submit">
              Bericht versturen
            </button>
          </form>
        </div>

        <div className="contact-direct">
          <h2 className="contact-direct__heading">Direct contact</h2>
          <p className="contact-direct__phone">
            <a href="tel:+31612989924">06-12989924</a>
          </p>
          <p className="contact-direct__text">
            Voor overleg of vragen kunt u ook direct bellen.
          </p>
        </div>
      </div>
    </main>
  );
}
