import React, { useEffect } from 'react';
import { X, Shield } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyConfidentialityModal: React.FC<Props> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/55 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#F4F5F7] border border-[#CBD2DC] rounded-2xl shadow-2xl overflow-hidden text-[#111215]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacy-confidentiality-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#E4E7EC] border-b border-[#CBD2DC] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#F4F5F7] rounded-lg border border-[#CBD2DC]">
              <Shield className="w-5 h-5 text-[#E10600]" />
            </div>
            <h3 id="privacy-confidentiality-title" className="text-lg font-bold font-heading text-[#111215]">
              Confidencialitat i ús de cookies
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#4B5563] hover:text-[#111215] rounded-lg hover:bg-[#D5DAE2] transition-colors cursor-pointer"
            aria-label="Tancar privacitat i confidencialitat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 max-h-[72vh] overflow-y-auto space-y-5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
          <div className="p-4 bg-[#E4E7EC] border border-[#CBD2DC] rounded-xl text-[#111215]">
            <p className="leading-relaxed">
              <strong>Informació al visitant del nostre web (soci, client o visitant d&apos;ara endavant) de l&apos;existència del fitxer i sol·licitud del consentiment per al tractament automatitzat de les dades:</strong>{' '}
              amb relació a les dades de caràcter personal facilitades pel soci o client als formularis que puguin existir al lloc web{' '}
              <strong>www.preparadorsesportius.cat</strong> (botiga en línia i plataforma tècnica propietat de{' '}
              <strong>PreparadorsEsportius S.A.</strong>, amb CIF: <strong>A-08998877</strong>, inscrita al Registre Mercantil de Barcelona i amb seu a Carrer del Motorsport, Nau 14, Polígon Industrial Circuit de Catalunya, 08160 Montmeló), compleix la normativa vigent establerta a la Llei Orgànica 15/1999, de 13 de desembre, de Protecció de Dades de Caràcter Personal (LOPD), la LOPDGDD 3/2018 i el Reglament UE 2016/679 de Protecció de Dades (RGPD / GDPR), així com la resta de legislació que la desenvolupa, i informa l&apos;usuari que les dades referides seran incloses en un fitxer per al seu tractament automatitzat, prestant el client el seu consentiment mitjançant l&apos;acceptació d&apos;aquestes condicions.
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
              Qui és el Responsable del tractament de les teves dades?
            </h4>
            <p>
              <strong>www.preparadorsesportius.cat</strong> (botiga en línia i taller especialitzat en ral·li i motorsport propietat de{' '}
              <strong>PreparadorsEsportius S.A.</strong>, amb CIF: <strong>A-08998877</strong>, inscrita al Registre Mercantil de Barcelona, Polígon Industrial Circuit de Catalunya, Nau 14, 08160 Montmeló).
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
              Amb quina finalitat tractem les teves dades personals?
            </h4>
            <p>
              <strong>PreparadorsEsportius S.A.</strong> tractarà aquestes dades per a la facturació, l&apos;enviament i entrega del producte, la gestió dels serveis tècnics, reprogramacions en banc 4x4 o homologacions sol·licitades, la formalització de la compravenda realitzada, reserva de productes, avisos de disponibilitat, promocions de productes relacionats amb els consultats o comprats sempre vinculats a la temàtica del nostre web, pagaments i cobraments i atenció de possibles reclamacions, no essent el nostre negoci relacionat amb l&apos;ús comercial de dades personals, sinó la venda d&apos;accessoris homologats FIA, serveis d&apos;enginyeria i la gestió de les dades mínimes necessàries per a aquesta funció.
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
              Quins són els teus drets quan ens facilites les teves dades i com pots exercir-los?
            </h4>
            <p>
              <strong className="text-[#111215]">Drets d&apos;accés, rectificació, supressió, portabilitat i limitació o oposició:</strong>{' '}
              l&apos;usuari o client que introdueixi les seves dades personals als diferents formularis d&apos;alta o consulta està facultat per exercitar els seus drets d&apos;accés, rectificació, supressió, portabilitat i limitació o oposició sol·licitant-ho per correu electrònic a l&apos;adreça{' '}
              <strong className="text-[#111215]">contacte@preparadorsesportius.cat</strong>, incloent-hi còpia del DNI o document identificatiu equivalent del titular de les dades.{' '}
              <strong>PreparadorsEsportius S.A.</strong> es compromet al respecte i confidencialitat absoluta en la recollida i el tractament de les dades personals del client, declarant el seu compromís de no cedir-les a tercers en cap cas sense comptar amb el consentiment previ dels seus titulars.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
              Per quant de temps conservarem les teves dades?
            </h4>
            <p>
              Les teves dades seran conservades mentre duri la relació contractual i comercial amb nosaltres, fins que en sol·licitis la supressió, així com durant el temps necessari per complir les obligacions legals aplicables.
            </p>
            <p>
              <strong className="text-[#111215]">Seguretat:</strong>{' '}
              PreparadorsEsportius S.A. assegura l&apos;absoluta confidencialitat i privacitat de les dades personals recollides i, per això, s&apos;han adoptat mesures de seguretat per evitar l&apos;alteració, la pèrdua, el tractament o l&apos;accés no autoritzat i garantir-ne així la integritat i seguretat, especialment les previstes al Reial Decret 994/1999, d&apos;11 de juny, pel qual s&apos;aprova el Reglament de mesures de seguretat dels fitxers automatitzats que continguin dades de caràcter personal. PreparadorsEsportius S.A. no serà responsable en cap cas de les incidències que puguin sorgir entorn de les dades personals quan es derivin bé d&apos;un atac o accés no autoritzat als sistemes de tal manera que sigui impossible de detectar per les mesures de seguretat implantades, o bé quan es degui a una manca de diligència del client pel que fa a la guarda i custòdia de les seves claus d&apos;accés o de les seves pròpies dades personals.
            </p>
            <p>
              <strong className="text-[#111215]">Veracitat de les dades:</strong>{' '}
              el client és responsable de la veracitat de les seves dades, comprometent-se a no introduir dades falses i a procedir a modificar-les si fos necessari. En cas de fallada greu de seguretat, tant els clients afectats com les entitats necessàries seran avisats d&apos;aquesta incidència.
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
              Legitimació i terminis de conservació
            </h4>
            <p>
              La base per al tractament de les dades és el consentiment dels usuaris mitjançant l&apos;acceptació d&apos;aquestes Condicions i de les Condicions d&apos;Ús disponibles a{' '}
              <strong>www.preparadorsesportius.cat</strong>. Les dades es conservaran mentre es mantingui la relació i no se&apos;n sol·liciti la supressió i, en qualsevol cas, en compliment dels terminis legals de prescripció que resultin aplicables. En cas de no facilitar les dades necessàries per a aquesta finalitat, no serà possible la compra o contractació en línia a la nostra botiga.
            </p>
          </div>

          {/* Política de Cookies */}
          <div className="pt-2 border-t border-[#CBD2DC] space-y-4">
            <div className="space-y-2">
              <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
                Política de Cookies
              </h4>
              <p>
                Aquest web utilitza cookies pròpies i de tercers per a la navegació i el mesurament de dades estadístiques. Una cookie és un fitxer que es descarrega al vostre ordinador o un altre dispositiu en accedir a determinades pàgines web amb informació sobre la vostra navegació en aquest lloc web. A continuació es detallen les cookies que utilitza aquest lloc web:
              </p>
            </div>

            {/* Table 1: Cookies pròpies */}
            <div className="space-y-2">
              <h5 className="font-bold text-xs uppercase tracking-wider text-[#111215]">
                Cookies pròpies necessàries per navegar per la pàgina
              </h5>
              <div className="overflow-x-auto rounded-xl border border-[#CBD2DC] bg-[#FFFFFF]">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#E4E7EC] text-[#111215] border-b border-[#CBD2DC]">
                      <th className="p-2.5 font-bold">COOKIE</th>
                      <th className="p-2.5 font-bold">FINALITAT</th>
                      <th className="p-2.5 font-bold">DURADA</th>
                      <th className="p-2.5 font-bold">DOMINI</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#CBD2DC]">
                    <tr>
                      <td className="p-2.5 font-mono font-semibold text-[#111215] whitespace-nowrap">OsCsid</td>
                      <td className="p-2.5">Identificador de sessió necessari perquè l&apos;usuari pugui navegar pel web.</td>
                      <td className="p-2.5 whitespace-nowrap">Sessió</td>
                      <td className="p-2.5 font-mono whitespace-nowrap">www.preparadorsesportius.cat</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-mono font-semibold text-[#111215] whitespace-nowrap">CookiesDirective</td>
                      <td className="p-2.5">Emmagatzema la data i l&apos;hora d&apos;acceptació de la directiva sobre la informació de cookies del web. Registra si l&apos;usuari accepta les cookies.</td>
                      <td className="p-2.5 whitespace-nowrap">Permanent</td>
                      <td className="p-2.5 font-mono whitespace-nowrap">www.preparadorsesportius.cat</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Table 2: Cookies de tercers */}
            <div className="space-y-2">
              <h5 className="font-bold text-xs uppercase tracking-wider text-[#111215]">
                Cookies de tercers
              </h5>
              <div className="overflow-x-auto rounded-xl border border-[#CBD2DC] bg-[#FFFFFF]">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#E4E7EC] text-[#111215] border-b border-[#CBD2DC]">
                      <th className="p-2.5 font-bold">COOKIE</th>
                      <th className="p-2.5 font-bold">FINALITAT</th>
                      <th className="p-2.5 font-bold">DURADA</th>
                      <th className="p-2.5 font-bold">DOMINI</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#CBD2DC]">
                    <tr>
                      <td className="p-2.5 font-mono font-semibold text-[#111215] whitespace-nowrap">_utma (1)</td>
                      <td className="p-2.5">Cookie fixada per la biblioteca JavaScript analytics.js (Universal Analytics) que conté un identificador anònim usat per distingir usuaris.</td>
                      <td className="p-2.5 whitespace-nowrap">Persistent</td>
                      <td className="p-2.5 font-mono whitespace-nowrap">www.preparadorsesportius.cat</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-mono font-semibold text-[#111215] whitespace-nowrap">_utmz (1)</td>
                      <td className="p-2.5">Cookie fixada per la biblioteca JavaScript analytics.js (Universal Analytics) que conté un identificador anònim usat per distingir usuaris i l&apos;origen de la visita.</td>
                      <td className="p-2.5 whitespace-nowrap">Persistent</td>
                      <td className="p-2.5 font-mono whitespace-nowrap">www.preparadorsesportius.cat</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-mono font-semibold text-[#111215] whitespace-nowrap">_utmb (1)</td>
                      <td className="p-2.5">Cookie fixada per la biblioteca JavaScript analytics.js (Universal Analytics) que conté un identificador anònim usat per distingir usuaris i sessions.</td>
                      <td className="p-2.5 whitespace-nowrap">Persistent</td>
                      <td className="p-2.5 font-mono whitespace-nowrap">www.preparadorsesportius.cat</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-mono font-semibold text-[#111215] whitespace-nowrap">_utmt (1)</td>
                      <td className="p-2.5">Cookie fixada per la biblioteca JavaScript analytics.js (Universal Analytics) per gestionar la taxa de peticions i distingir usuaris.</td>
                      <td className="p-2.5 whitespace-nowrap">Persistent</td>
                      <td className="p-2.5 font-mono whitespace-nowrap">www.preparadorsesportius.cat</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-mono font-semibold text-[#111215] whitespace-nowrap">_utmc (1)</td>
                      <td className="p-2.5">Cookie fixada per la biblioteca JavaScript analytics.js (Universal Analytics) que conté un identificador anònim usat per distingir usuaris.</td>
                      <td className="p-2.5 whitespace-nowrap">Persistent</td>
                      <td className="p-2.5 font-mono whitespace-nowrap">www.preparadorsesportius.cat</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-mono font-semibold text-[#111215] whitespace-nowrap">__zlcmid (2)</td>
                      <td className="p-2.5">Emmagatzema un identificador d&apos;usuari per poder mantenir una sessió de xat d&apos;assistència.</td>
                      <td className="p-2.5 whitespace-nowrap">Persistent</td>
                      <td className="p-2.5 font-mono whitespace-nowrap">www.preparadorsesportius.cat</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <p>
                <strong className="text-[#111215]">(1) Cookies de Google Analytics:</strong>{' '}
                permeten fer un seguiment del lloc web mitjançant l&apos;eina Google Analytics, que és un servei proporcionat per Google per obtenir informació dels accessos dels usuaris als llocs web. Algunes de les dades emmagatzemades per a anàlisis posteriors són: el nombre de vegades que l&apos;usuari ha visitat el lloc web, dates de la primera i l&apos;última visita, durada de les visites, pàgina des de la qual ha accedit, motor de cerca o enllaç seleccionat, ubicació aproximada d&apos;accés, etc. La configuració d&apos;aquestes cookies està predeterminada pel servei de Google; us suggerim consultar la pàgina de privacitat de Google per obtenir més informació i saber com deshabilitar-les (entenent que no som responsables del contingut o la veracitat dels llocs web de tercers).
              </p>
              <p>
                <strong className="text-[#111215]">(2) Cookies de Zopim:</strong>{' '}
                utilitzades per al funcionament del xat. Podeu obtenir més informació sobre les cookies que utilitza i com deshabilitar-les a{' '}
                <a
                  href="https://www.zopim.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#111215] font-semibold underline hover:text-[#E10600]"
                >
                  https://www.zopim.com/privacy
                </a>{' '}
                (entenent que no som responsables del contingut o la veracitat dels llocs web de tercers).
              </p>
              <p>
                <strong className="text-[#111215]">(3) Cookies d&apos;AddThis:</strong>{' '}
                utilitzades per compartir informació del web a les xarxes socials. Podeu obtenir més informació sobre les cookies que utilitza i com deshabilitar-les a{' '}
                <a
                  href="https://www.addthis.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#111215] font-semibold underline hover:text-[#E10600]"
                >
                  https://www.addthis.com/privacy
                </a>{' '}
                (entenent que no som responsables del contingut o la veracitat dels llocs web de tercers).
              </p>
              <p>
                <strong className="text-[#111215]">(4) Cookies de Twitter:</strong>{' '}
                utilitzades per compartir informació del web a Twitter/X. Podeu obtenir més informació sobre les cookies que utilitza i com deshabilitar-les a{' '}
                <a
                  href="https://twitter.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#111215] font-semibold underline hover:text-[#E10600]"
                >
                  https://twitter.com/privacy
                </a>{' '}
                (entenent que no som responsables del contingut o la veracitat dels llocs web de tercers).
              </p>
              <p>
                Si preferiu restringir, bloquejar o eliminar les cookies d&apos;aquest lloc web, podeu fer-ho modificant la configuració del navegador instal·lat al vostre ordinador:
              </p>
            </div>

            {/* Browser Info Links */}
            <div className="p-4 bg-[#E4E7EC] border border-[#CBD2DC] rounded-xl space-y-1.5 text-xs">
              <p>
                Per a més informació sobre el navegador Explorer / Edge{' '}
                <a
                  href="https://support.microsoft.com/ca-es/windows/suprimir-i-administrar-galetes-168dab11-0753-043d-7c16-ede5947fc64d"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline text-[#111215] hover:text-[#E10600]"
                >
                  feu clic aquí
                </a>.
              </p>
              <p>
                Per a més informació sobre el navegador Firefox{' '}
                <a
                  href="https://support.mozilla.org/ca/kb/Galetes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline text-[#111215] hover:text-[#E10600]"
                >
                  feu clic aquí
                </a>.
              </p>
              <p>
                Per a més informació sobre el navegador Opera{' '}
                <a
                  href="https://help.opera.com/en/latest/web-preferences/#cookies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline text-[#111215] hover:text-[#E10600]"
                >
                  feu clic aquí
                </a>.
              </p>
              <p>
                Per a més informació sobre el navegador Google Chrome{' '}
                <a
                  href="https://support.google.com/chrome/answer/95647?hl=ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline text-[#111215] hover:text-[#E10600]"
                >
                  feu clic aquí
                </a>.
              </p>
              <p>
                Per a més informació sobre el navegador Safari{' '}
                <a
                  href="https://support.apple.com/ca-es/guide/safari/sfri11471/mac"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline text-[#111215] hover:text-[#E10600]"
                >
                  feu clic aquí
                </a>.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#E4E7EC] border-t border-[#CBD2DC] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-sm font-semibold text-[#FFFFFF] bg-[#E10600] hover:bg-[#C40500] rounded-lg transition-colors cursor-pointer"
          >
            D&apos;acord, tancar
          </button>
        </div>
      </div>
    </div>
  );
};
