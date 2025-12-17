import Link from "next/link"
import Image from "next/image"
import { CheckCircle, ArrowLeft } from "lucide-react"
import type { Metadata } from "next"
import { CharlotteChatbot } from "@/components/charlotte-chatbot"

export const metadata: Metadata = {
  title: "RPO – Recruitment Process Outsourcing | Festpreis-Recruiting deutschlandweit | Lacar Associate",
  description:
    "RPO von RSG Wiesbaden: Wir übernehmen Ihren kompletten Recruiting-Prozess zum transparenten Festpreis – in Berlin, Hamburg, München, Frankfurt, Köln & NRW.",
  alternates: { canonical: "https://lacar-associate.de/rpo" },
}

export default function RPOPage() {
  return (
    <main className="pt-16 md:pt-20">
      <section className="bg-primary text-white py-12 md:py-16 lg:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">
              RPO – Recruitment Process Outsourcing zum Festpreis
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 md:mb-8">
              Wir übernehmen Ihren kompletten Recruiting-Prozess – von Berlin bis München, Frankfurt bis Hamburg.
              Transparent, effizient und messbar.
            </p>
            <Link
              href="/kontakt"
              className="bg-accent hover:bg-accent-light text-white font-medium py-2 px-4 md:py-3 md:px-6 rounded-md transition-all duration-300 inline-flex items-center justify-center text-sm md:text-base"
            >
              Jetzt RPO-Beratung anfragen
            </Link>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-primary">
                Was ist RPO? Recruitment Process Outsourcing erklärt
              </h2>
              <p className="text-gray-600 mb-3 md:mb-4 text-sm md:text-base">
                RPO bedeutet, dass wir als Ihr externer Partner den gesamten Recruiting-Prozess oder Teile davon
                übernehmen. Von der Strategie über das Sourcing bis zur finalen Einstellung – alles aus einer Hand,
                deutschlandweit aus Wiesbaden.
              </p>
              <ul className="space-y-2 md:space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-accent mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm md:text-base">
                    Komplette Übernahme Ihrer Recruiting-Funktion oder einzelner Bereiche
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-accent mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm md:text-base">
                    Skalierbar und flexibel – perfekt für Wachstumsphasen oder hohen Personalbedarf
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-accent mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm md:text-base">
                    Transparente Festpreise ohne versteckte Kosten – planbar und effizient
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-accent mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm md:text-base">
                    Einsatz modernster Recruiting-Technologien und datenbasierter Prozesse
                  </span>
                </li>
              </ul>
            </div>
            <div className="relative h-64 sm:h-72 md:h-80 lg:h-96">
              <Image
                src="/modern-recruitment-team-working-together-office.jpg"
                alt="RPO Recruitment Process Outsourcing – Modernes Recruiting-Team"
                fill
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-8 md:mb-12 text-primary text-center">
            Wie wir RPO bei Ihnen installieren – Unser 4-Phasen-Modell
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="bg-white p-4 md:p-6 rounded-lg shadow-md">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-lg md:text-xl mb-3 md:mb-4">
                1
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">Analyse & Strategie</h3>
              <p className="text-gray-600 text-sm md:text-base">
                Wir analysieren Ihre aktuellen Recruiting-Prozesse, Anforderungen und Herausforderungen. Gemeinsam
                entwickeln wir eine maßgeschneiderte RPO-Strategie für Berlin, Hamburg, München, Frankfurt, Köln oder
                Wiesbaden.
              </p>
            </div>
            <div className="bg-white p-4 md:p-6 rounded-lg shadow-md">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-lg md:text-xl mb-3 md:mb-4">
                2
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">Setup & Integration</h3>
              <p className="text-gray-600 text-sm md:text-base">
                Wir integrieren uns nahtlos in Ihre Systeme und Prozesse. Technologie-Stack, ATS-Anbindung und
                Kommunikationswege werden eingerichtet – schnell und reibungslos.
              </p>
            </div>
            <div className="bg-white p-4 md:p-6 rounded-lg shadow-md">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-lg md:text-xl mb-3 md:mb-4">
                3
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">Go-Live & Recruiting</h3>
              <p className="text-gray-600 text-sm md:text-base">
                Unser Team startet aktiv mit Sourcing, Direktansprache und Kandidatenmanagement. Sie behalten volle
                Transparenz über KPIs, Pipeline und Fortschritt – in Echtzeit.
              </p>
            </div>
            <div className="bg-white p-4 md:p-6 rounded-lg shadow-md">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-lg md:text-xl mb-3 md:mb-4">
                4
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">Optimierung & Skalierung</h3>
              <p className="text-gray-600 text-sm md:text-base">
                Kontinuierliche Prozessoptimierung, Reporting und Anpassung an Ihre wachsenden Anforderungen. Wir
                skalieren mit Ihnen – bundesweit und flexibel.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-primary text-center">
            Wann macht RPO Sinn für Ihr Unternehmen?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
            <div className="bg-white border border-gray-200 p-5 md:p-6 rounded-lg">
              <h3 className="text-lg md:text-xl font-bold mb-3 text-primary">Wachstumsphase</h3>
              <p className="text-gray-600 text-sm md:text-base">
                Sie planen schnelles Wachstum und benötigen viele qualifizierte Mitarbeiter in kurzer Zeit – von
                Engineering über IT bis Finance.
              </p>
            </div>
            <div className="bg-white border border-gray-200 p-5 md:p-6 rounded-lg">
              <h3 className="text-lg md:text-xl font-bold mb-3 text-primary">Ressourcenmangel</h3>
              <p className="text-gray-600 text-sm md:text-base">
                Ihr internes HR-Team ist überlastet oder Sie haben keine dedizierten Recruiter – wir springen ein und
                liefern sofort Ergebnisse.
              </p>
            </div>
            <div className="bg-white border border-gray-200 p-5 md:p-6 rounded-lg">
              <h3 className="text-lg md:text-xl font-bold mb-3 text-primary">Kostenkontrolle</h3>
              <p className="text-gray-600 text-sm md:text-base">
                Sie wollen Recruiting-Kosten senken und vorhersehbar machen – unser Festpreis-Modell macht es möglich.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-primary">
            RPO in Berlin, Hamburg, München, Frankfurt, Köln, Wiesbaden & NRW
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto mb-6 md:mb-8">
            Profitieren Sie von unserer bundesweiten Expertise im Recruitment Process Outsourcing. Transparent,
            skalierbar und zum Festpreis – so wie modernes Recruiting sein sollte.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/kontakt"
              className="bg-accent hover:bg-accent-light text-white font-medium py-2 px-4 md:py-3 md:px-6 rounded-md transition-all duration-300 inline-flex items-center justify-center text-sm md:text-base"
            >
              Jetzt RPO-Beratung anfragen
            </Link>
            <Link
              href="/personalvermittlung"
              className="bg-white border border-primary text-primary hover:bg-primary/5 font-medium py-2 px-4 md:py-3 md:px-6 rounded-md transition-all duration-300 inline-flex items-center justify-center text-sm md:text-base"
            >
              Mehr zu Personalvermittlung
            </Link>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-6 py-6 md:py-8">
        <Link
          href="/"
          className="inline-flex items-center text-primary hover:text-accent transition-colors text-sm md:text-base"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Zurück zur Startseite
        </Link>
      </div>
      <CharlotteChatbot />
    </main>
  )
}
