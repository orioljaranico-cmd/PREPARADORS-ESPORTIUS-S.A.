import React, { useEffect } from 'react';
import { X, FileText } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsOfUseModal: React.FC<Props> = ({ isOpen, onClose }) => {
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
        aria-labelledby="terms-of-use-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#E4E7EC] border-b border-[#CBD2DC] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#F4F5F7] rounded-lg border border-[#CBD2DC]">
              <FileText className="w-5 h-5 text-[#E10600]" />
            </div>
            <h3 id="terms-of-use-title" className="text-lg font-bold font-heading text-[#111215]">
              Condicions d&apos;Ús
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#4B5563] hover:text-[#111215] rounded-lg hover:bg-[#D5DAE2] transition-colors cursor-pointer"
            aria-label="Tancar condicions d'ús"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 max-h-[72vh] overflow-y-auto space-y-5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
          <div className="p-4 bg-[#E4E7EC] border border-[#CBD2DC] rounded-xl text-[#111215]">
            <p className="leading-relaxed">
              <strong>PREPARADORSESPORTIUS.CAT</strong> és una botiga en línia i plataforma tècnica propietat de{' '}
              <strong>PreparadorsEsportius S.A.</strong>, amb CIF: <strong>A-08998877</strong> (Inscrita al Registre Mercantil de Barcelona, amb seu a Carrer del Motorsport, Nau 14, Polígon Industrial Circuit de Catalunya, 08160 Montmeló), dedicada a la venda d&apos;accessoris, sistemes d&apos;escapament i equipament esportiu homologat i de competició per a vehicles de ral·li i motorsport. La nostra finalitat és oferir al client els millors productes relacionats amb la preparació, la seguretat FIA i el rendiment del seu vehicle, treballant amb les principals marques del sector.
            </p>
          </div>

          {/* Formes de pagament */}
          <div className="space-y-2">
            <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
              Formes de pagament
            </h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>Transferència bancària.</li>
              <li>Ingrés a qualsevol sucursal del BBVA.</li>
              <li>Bizum.</li>
              <li>Pagament a terminis finançat a 3, 6 o 12 mesos.</li>
              <li>Pagament contra reemborsament (senyal d&apos;un 30% del total per avançat).</li>
              <li>Pagament per PAYPAL intermediari segur (www.paypal.es).</li>
              <li>Pagament mitjançant targeta de crèdit: VISA, MASTERCARD...</li>
            </ul>
          </div>

          {/* Com realitzo la meva comanda */}
          <div className="space-y-2">
            <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
              Com realitzo la meva comanda?
            </h4>
            <ol className="list-decimal pl-5 space-y-1">
              <li>Seleccionar el(s) producte(s).</li>
              <li>Afegir a la cistella de la compra / sol·licitud.</li>
              <li>Confirmar articles i unitats.</li>
              <li>Seleccionar forma d&apos;enviament.</li>
              <li>Seleccionar forma de pagament.</li>
              <li>Confirmar totes les dades i acceptar les condicions.</li>
              <li>Finalitzar la comanda i rebre per correu electrònic la confirmació.</li>
            </ol>
            <p className="pt-1">
              Si teniu dubtes en qualsevol d&apos;aquests passos, podeu posar-vos en contacte amb nosaltres per correu electrònic o des del formulari de contacte.
            </p>
          </div>

          {/* Condicions */}
          <div className="space-y-3">
            <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
              Condicions Generals
            </h4>

            <div className="p-3.5 bg-[#E4E7EC] border border-[#CBD2DC] rounded-xl space-y-2 text-xs">
              <p>
                * El codi de descompte <strong>B.FRIDAY</strong> per al Black Friday només és aplicable a comandes de més de 200 €. Aquesta promoció no és vàlida per a comandes ja realitzades i que estiguin pendents d&apos;entregar. Tampoc s&apos;acceptaran cancel·lacions de comanda per tornar a comprar durant la promoció el mateix producte o el mateix producte i algun d&apos;addicional. Els 20 € de descompte només s&apos;aplicaran un cop per comanda, independentment que es compri més d&apos;un article.
              </p>
              <p>
                * Les despeses d&apos;enviament gratuïtes de promocions temporals només són vàlides per a enviaments dins de la península.
              </p>
            </div>

            <div className="space-y-2.5">
              <p>
                <strong className="text-[#111215]">1-</strong> El preu dels articles inclou l&apos;IVA. Tots els nostres preus estan en actualització constant (almenys cada 24 h) en funció dels preus marcats pels fabricants, els costos de transport i la demanda. Alguns dels nostres preus i ofertes només són vàlids per dies i hores limitats.
              </p>
              <p>
                <strong className="text-[#111215]">2-</strong> Els articles de carrosseria i fibra s&apos;entreguen sense pintar.
              </p>
              <p>
                <strong className="text-[#111215]">3-</strong> En realitzar la comanda s&apos;accepta que s&apos;ha entès i comprès perfectament l&apos;article i totes les seves característiques, consultant si cal per telèfon, correu electrònic o al web del mateix fabricant de cada article.
              </p>
              <p>
                <strong className="text-[#111215]">4-</strong> Els preus marcats amb 0 € i 999.999 € s&apos;han de consultar per saber el preu real en funció del model de vehicle.
              </p>
              <p>
                <strong className="text-[#111215]">5.1-</strong> Les despeses generades en la realització de comandes via PAYPAL (un 3,5% sobre el valor) seran assumides pel comprador (sigui quin sigui el motiu de la devolució o cancel·lació de la comanda, incloent-hi la no acceptació del termini d&apos;entrega o la manca d&apos;estoc en el moment de la comanda).
              </p>
              <p>
                <strong className="text-[#111215]">6.1-</strong> Les despeses generades per devolucions via PAYPAL de comandes anul·lades (un 3,5% sobre el valor) seran assumides pel comprador (sigui quin sigui el motiu de la devolució o cancel·lació de la comanda, incloent-hi la no acceptació del termini d&apos;entrega o la manca d&apos;estoc en el moment de la comanda).
              </p>
              <p>
                <strong className="text-[#111215]">7- Devolucions:</strong> Per a la devolució de qualsevol article és necessari i obligatori que aquest no hagi estat utilitzat i que conservi tots els embalatges originals. El client enviarà el material a les nostres instal·lacions de Montmeló (a l&apos;adreça indicada per la companyia en el moment de confirmar la devolució mitjançant agència privada de missatgeria amb justificant de recepció; no s&apos;acceptaran entregues en mà sense cita) i, després de comprovar-ne l&apos;estat, es procedirà a la devolució si escau, mai abans de rebre i verificar el material retornat. En el cas de les comandes importades sota comanda des d&apos;altres països i enviades directament des del fabricant, en cas de devolució per voluntat del client i no per un error o problema, l&apos;enviament haurà de ser pagat pel client fins a l&apos;origen de la mercaderia. No s&apos;acceptaran devolucions d&apos;articles enviats correctament i sense defectes passats 14 dies naturals des de l&apos;entrega (data de la signatura de l&apos;albarà d&apos;entrega a l&apos;adreça indicada pel client). En el cas que ens hàgim equivocat de producte o que aquest arribi defectuós, ens encarregarem d&apos;enviar-vos l&apos;article correcte (el client ha d&apos;avisar dins les següents 48 hores a la recepció enviant fotografies del producte, la referència gravada i explicant la situació justificadament). No es muntarà, utilitzarà ni manipularà el producte sota cap concepte abans de la resposta per part de PreparadorsEsportius S.A. i/o el fabricant, ja que en cas contrari es podria danyar el producte i s&apos;anul·laria la possibilitat de devolució. No s&apos;acceptaran devolucions de productes usats o manipulats. En cap cas es retornarà l&apos;import del producte; se substituirà per l&apos;article correcte. No s&apos;acceptaran devolucions argumentades en una major o menor sonoritat d&apos;escapaments o comportament acústic, essent aquest un valor subjecte a les característiques del fabricant, l&apos;estat del vehicle i la configuració general. Tots els àudios i vídeos de demostració enviats o vistos al web del fabricant són orientatius i no contractuals. No s&apos;abonaran costos de muntatge/desmuntatge de peces, enviaments addicionals, indisponibilitat del vehicle ni estada del cotxe en tallers.
              </p>
              <p>
                <strong className="text-[#111215]">8-</strong> En el cas de qualsevol producte, si no s&apos;indica específicament, no inclourà cap accessori addicional com embellidors, reixetes, fixacions especials o ornaments, fins i tot encara que apareguin a la fotografia. A les fotos en què un article aparegui muntat al cotxe, el preu no inclou ni el vehicle ni cap altre accessori.
              </p>
              <p>
                <strong className="text-[#111215]">9-</strong> Productes importats en exclusiva o fora d&apos;estoc podrien no complir els terminis d&apos;entrega habituals; en aquest cas avisarem el client per indicar-li el termini correcte. No ens fem càrrec d&apos;indemnitzacions per retards.
              </p>
              <p>
                <strong className="text-[#111215]">10-</strong> Alguns productes poden variar lleugerament respecte a la seva fotografia per canvis del fabricant.
              </p>
              <p>
                <strong className="text-[#111215]">11-</strong> Els articles que no indiquin explícitament a la seva descripció que disposen d&apos;homologació per a la ITV poden no tenir-ne; cal consultar cada referència. A partir del dia 14/01/2013 la llei exigeix que, a més que el producte estigui homologat per a ús en via pública, s&apos;entregui un informe de conformitat no inclòs en el preu i essent-ne opcional l&apos;adquisició. Els productes que inclouen supressor de silenciador, catalitzador, FAP/DPF, arcs de seguretat Annex J, baquets de competició o cartografies de centraleta de ral·li estan dissenyats exclusivament per a ús en competició i no estan homologats per circular pel carrer ni per superar la ITV. Els components homologats que requereixen un canvi de geometria (per exemple passar d&apos;una sortida en un lateral a dues sortides) exigeixen adaptar el para-xocs o difusor posterior; aquest canvi geomètric s&apos;ha d&apos;homologar a part, no essent suficient l&apos;homologació pròpia de la peça.
              </p>
              <p>
                <strong className="text-[#111215]">12-</strong> Si es rebutja l&apos;entrega del producte quan aquest arribi a l&apos;adreça indicada (el client es nega a pagar o a recollir-lo), el senyal pagat es perdrà en el cas dels enviaments contra reemborsament. En el cas de pagament per qualsevol altra forma (transferència, ingrés, PayPal, targeta o pagament fraccionat), si el client no accepta l&apos;entrega, l&apos;empresa de transport retornarà el producte a les nostres instal·lacions i el client es farà càrrec dels costos originats i d&apos;una penalització igual al 30% de l&apos;import total de la comanda. Si es vol fer una devolució cal acceptar el paquet i completar el procés ordinari de devolucions. Un cop el producte surt del magatzem, l&apos;enviament no es pot aturar, ja que treballem amb empreses privades de transport i no amb flota pròpia; per tant, si es vol cancel·lar la comanda caldrà esperar a rebre-la i iniciar el procés ordinari de devolucions.
              </p>
              <p>
                <strong className="text-[#111215]">13-</strong> En el cas dels enviaments contra reemborsament, el percentatge aplicat per l&apos;empresa de transport va a càrrec del comprador.
              </p>
              <p>
                <strong className="text-[#111215]">14-</strong> En la majoria dels vehicles fabricats a partir de l&apos;any 2005 pot ser necessari tallar o adaptar la línia de sèrie o els punts de fixació per a la instal·lació de trams individuals o suports de competició, sense necessitar habitualment peces addicionals a les que es subministren amb el kit. És responsabilitat del client revisar-ho prèviament o enviar una fotografia de la part inferior o xassís del vehicle a contacte@preparadorsesportius.cat perquè l&apos;informem de les diferents opcions.
              </p>
              <p>
                <strong className="text-[#111215]">15- Garanties:</strong> La garantia del producte és l&apos;establerta pel fabricant en cada cas (1 o 2 anys segons referència; consulteu-ho prèviament). Per tramitar-la, el client està obligat a facilitar-nos tota la informació que el fabricant requereixi (codis gravats al producte o etiqueta FIA, fotografies de zones específiques, enviament del producte a la fàbrica del productor per analitzar la fallada, etc.). El fabricant reposarà el producte en garantia per un de nou un cop hagi rebut la peça defectuosa i es demostri que es tracta d&apos;un defecte de fabricació i no d&apos;un problema per mal ús, impacte en tram o muntatge incorrecte. La garantia no inclou les despeses d&apos;enviament del producte a reposar, muntatge/desmuntatge de peces, enviaments addicionals, indisponibilitat del vehicle ni estada en tallers si el fabricant no els cobreix.
              </p>
              <p>
                <strong className="text-[#111215]">16-</strong> Els trams d&apos;escapament esportius amb silenciadors/catalitzadors, així com determinats components de fricció o suspensió, requereixen un període inicial de rodatge i estabilització tèrmica fins a assolir el seu rendiment o so esportiu definitiu. Això és especialment notable en components amb homologació CE per a la ITV, on els decibels màxims vénen delimitats per llei; el temps d&apos;assentament acostuma a variar entre 2 i 3 setmanes en funció dels quilòmetres recorreguts.
              </p>
              <p>
                <strong className="text-[#111215]">17-</strong> En el cas d&apos;enviaments a Ceuta, Melilla, les Illes Canàries i fora d&apos;Espanya, les despeses de duanes no estan incloses i van a càrrec del comprador. Les despeses d&apos;enviament a aquestes zones s&apos;han de calcular manualment un cop coneguda l&apos;adreça completa d&apos;entrega, les dimensions i el pes del paquet. Addicionalment, l&apos;IVA serà descomptat de manera manual per a les comandes a les Canàries, Ceuta i Melilla.
              </p>
              <p>
                <strong className="text-[#111215]">18-</strong> En cas que un producte arribi en mal estat o colpejat pel transport, és necessari i obligatori avisar-nos per correu electrònic dins les 24 hores següents a la recepció de la comanda, així com trucar a l&apos;empresa de transport que l&apos;ha entregat indicant el que ha passat (termini límit: 24 hores des de la recepció). En cas contrari, ni l&apos;empresa de transport ni PreparadorsEsportius S.A. podrem fer-nos-en càrrec. Un cop fet l&apos;avís, espereu que contactem amb vós per indicar-vos els següents passos, feu fotografies dels desperfectes del producte i/o la caixa i envieu-nos-les per correu electrònic. No munteu ni manipuleu el producte fins que no ho comprovem tot i us ho indiquem.
              </p>
              <p>
                <strong className="text-[#111215]">19-</strong> En cap cas es cobreixen costos de muntatge/desmuntatge de peces, enviaments addicionals, indisponibilitat del vehicle ni estada del cotxe en tallers per cap motiu.
              </p>
              <p>
                <strong className="text-[#111215]">20-</strong> Les comandes que es fabriquin específicament i de manera personalitzada per a un client o vehicle —és a dir, totes les que requereixin demanar la fitxa tècnica del vehicle, mesures d&apos;arc Annex J o programació específica i el seu enviament a fàbrica— comportaran, en cas de cancel·lació, un cost del 50% de l&apos;import de la comanda. Addicionalment, no s&apos;accepten devolucions d&apos;aquest tipus de comandes personalitzades i fabricades a mida.
              </p>
              <p>
                <strong className="text-[#111215]">21-</strong> Tots els preus del web són vàlids llevat d&apos;error tipogràfic.
              </p>
              <p>
                <strong className="text-[#111215]">22-</strong> Alguns productes amb més d&apos;un metre de longitud i/o un pes molt elevat (com gàbies de seguretat, baquets, línies d&apos;escapament o kits de frens) poden no admetre enviament contra reemborsament (ho confirmarem en cada cas). En el cas de productes de gran volum (més d&apos;1 × 0,5 × 0,5 metres) o gran pes (més de 30 kg), les despeses d&apos;enviament s&apos;han de recalcular. Les despeses d&apos;enviament de productes de gran volum fora de la península s&apos;han de confirmar per telèfon o correu electrònic.
              </p>
              <p>
                <strong className="text-[#111215]">23-</strong> Ens reservem el dret de cancel·lar qualsevol comanda de manera unilateral per raons objectives en qualsevol moment sense que això pugui generar cap indemnització ni reclamació per part del comprador. En ocasions poden existir referències que deixen de fabricar-se, trencaments d&apos;estoc o situacions similars que obliguin a fer aquesta cancel·lació. Addicionalment, això també pot passar quan requerim informació tècnica del vehicle per verificar la compatibilitat d&apos;un producte i el client no la facilita. L&apos;empresa també es reserva el dret de cancel·lar la comanda per qualsevol altre motiu objectiu sense necessitat de justificació, retornant en tot cas el 100% de l&apos;import pagat pel client en el moment de prendre aquesta decisió i comunicant-ho per escrit.
              </p>
              <p>
                <strong className="text-[#111215]">24- Jurisdicció i fur aplicable:</strong> La llei aplicable a qualsevol controvèrsia que sorgeixi amb relació al present web i als continguts que s&apos;hi ofereixen serà la llei espanyola. Les parts acorden sotmetre&apos;s als Jutjats i Tribunals de la ciutat de Barcelona, amb renúncia expressa a qualsevol altre fur que els pogués correspondre.
              </p>
              <p>
                <strong className="text-[#111215]">25-</strong> La nul·litat de qualsevol de les condicions anteriors no anul·larà la resta.
              </p>
              <p>
                <strong className="text-[#111215]">26-</strong> Les condicions de privacitat i confidencialitat d&apos;aquest acord es regiran per les indicades a la nostra Política de Privacitat i Confidencialitat i són d&apos;acceptació obligatòria per poder tramitar qualsevol comanda o petició.
              </p>
            </div>
          </div>

          {/* Contacte */}
          <div className="p-4 bg-[#E4E7EC] border border-[#CBD2DC] rounded-xl space-y-1.5 text-xs">
            <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
              Contacte
            </h4>
            <p>Si teniu qualsevol consulta o dubte, podeu contactar amb PreparadorsEsportius S.A. a través de:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Correu electrònic: <strong className="text-[#111215]">contacte@preparadorsesportius.cat</strong></li>
              <li>A través del formulari de la secció Contacte del nostre web</li>
              <li>Telèfon: <strong className="text-[#111215]">+34 938 456 789</strong> (Urgències de cursa: +34 670 123 456)</li>
            </ul>
            <p className="pt-1 font-medium text-[#111215]">
              Si teniu qualsevol suggeriment, envieu-nos-el; estarem encantats de poder millorar el nostre servei!
            </p>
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
