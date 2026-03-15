export default function SamenwerkenPage() {
  return (
    <main className="page">
      <div className="container">
        <h1 className="page-heading">Samenwerken</h1>
        <p className="page-intro" style={{ marginBottom: "2rem" }}>
          SolidCare werkt samen met gemeenten, jeugdreclassering, onderwijs en
          instellingen. We positioneren ons als betrouwbare partner: helder in
          communicatie, stabiel in uitvoering en gericht op duurzaam resultaat.
        </p>

        <div className="collab-diagram" role="img" aria-label="Samenwerking: Gemeente, SolidCare en jongere of gezin verbonden">
          <span className="collab-diagram__entity">Gemeente</span>
          <span className="collab-diagram__connector" aria-hidden />
          <span className="collab-diagram__entity collab-diagram__entity--center">SolidCare</span>
          <span className="collab-diagram__connector" aria-hidden />
          <span className="collab-diagram__entity">Jongere / gezin</span>
        </div>

        <div className="editorial-block">
          <p>
            Samenwerking begint bij duidelijke communicatie. We zijn transparant
            over wat we doen, wat we zien en wat we rapporteren. Geen verrassingen
            achteraf—wel tijdige afstemming met opdrachtgevers en ketenpartners.
            Daardoor ontstaat vertrouwen en kunnen we effectief samen optrekken.
          </p>
          <p>
            Rapportage is onderdeel van ons werk. We leveren heldere, feitelijke
            verslaglegging die aansluit op wat de opdrachtgever nodig heeft.
            Geen overbodige laag—wel de informatie die nodig is om besluiten te
            nemen en de begeleiding goed te laten aansluiten.
          </p>
        </div>

        <div className="statement-block">
          <p>
            Afstemming met andere partijen—jeugdbescherming, school, wijkteam—is
            voor ons vanzelfsprekend. We denken mee over wie wat doet en houden
            de lijnen kort. Zo blijft de begeleiding coherent en wordt
            dubbelwerk voorkomen.
          </p>
        </div>

        <div className="editorial-block">
          <p>
            Betrouwbaarheid en stabiliteit in uitvoering staan centraal. We
            komen onze afspraken na, zijn bereikbaar en voorspelbaar. Opdrachtgevers
            kunnen rekenen op vaste gezichten en een consistente aanpak. Dat
            biedt rust voor cliënten, ouders en alle betrokken partijen.
          </p>
        </div>

        <section className="framed-section" style={{ marginTop: "2rem" }}>
          <h2>Voor wie we werken</h2>
          <p>
            <strong>Gemeenten:</strong> wij sluiten aan op de vraag naar
            begeleiding, toezicht en ondersteuning binnen de Jeugdwet en WMO.
            Heldere afspraken, transparante rapportage en afstemming met het
            wijkteam of de jeugdconsulent.
          </p>
          <p>
            <strong>Jeugdreclassering:</strong> we werken binnen verplicht
            kader en weten hoe we ons verhouden tot de reclassering, de rechter
            en de jongere. Duidelijke kaders, consequente uitvoering en
            tijdige terugkoppeling.
          </p>
          <p>
            <strong>Onderwijs:</strong> inzet bij schoolgerelateerde
            begeleiding of toezicht, in afstemming met school en ouders. We
            denken mee over gedrag, aanwezigheid en de samenwerking met
            zorgpartners.
          </p>
          <p>
            <strong>Instellingen:</strong> ondersteuning in woongroepen,
            behandelcontext of dagbesteding. We leveren begeleiding en toezicht
            op maat en sluiten aan op de werkwijze en kaders van de
            instelling.
          </p>
        </section>
      </div>
    </main>
  );
}
