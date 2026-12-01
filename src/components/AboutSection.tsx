import React from 'react';
import { 
  ShieldCheck, 
  Award, 
  Gauge, 
  Wrench, 
  Users, 
  CheckCircle2, 
  MapPin, 
  Layers,
  Cpu,
  FileCheck2
} from 'lucide-react';
import { COMPANY_VALUES } from '../data/mockData';

export const AboutSection: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    ShieldCheck: <ShieldCheck className="w-6 h-6 text-[#E10600]" />,
    Gauge: <Gauge className="w-6 h-6 text-[#FFD100]" />,
    Wrench: <Wrench className="w-6 h-6 text-[#FFD100]" />,
    Award: <Award className="w-6 h-6 text-[#E10600]" />
  };

  const facilities = [
    {
      title: "Banc de Potència 4x4 Sincronitzat",
      description: "Mesurador dinamomètric de corrons d'alta precisió capaç de suportar fins a 1.200 CV i 1.400 Nm de parell motor, amb simulació de càrrega dinàmica i ventilació d'alta pressió.",
      tag: "1.200 CV · Calibració ECU"
    },
    {
      title: "Departament d'Estructures & Soldadura TIG",
      description: "Instal·lacions homologades per al conformat, doblegat per mandrí i soldadura d'arcs de seguretat en acer 25CrMo4, seguint les especificacions de l'Annex J de la FIA.",
      tag: "25CrMo4 · Certificat Tècnic"
    },
    {
      title: "Unitat Mòbil d'Assistència als Trams",
      description: "Camions taller totalment equipats presents als parcs d'assistència dels campionats de Catalunya, S-CER i proves internacionals de ral·li, amb recanvi homologat immediat.",
      tag: "Suport 24h a Cursa"
    }
  ];

  const team = [
    {
      name: "Marc Rovira",
      role: "Enginyer Cap d'Homologacions FIA",
      experience: "18 anys d'experiència a WRC i ERC",
      badge: "Inspector Certificat"
    },
    {
      name: "Carles Fontanals",
      role: "Especialista en Xassís & Arcs de Seguretat",
      experience: "Més de 300 gàbies soldades per a competició",
      badge: "Soldador Acreditat TIG"
    },
    {
      name: "Laura Soler",
      role: "Cap de Seguretat Activa & Extinció",
      experience: "Especialista en sistemes de gas Novec i telemetria",
      badge: "Certificació FIA 8865"
    }
  ];

  return (
    <section id="quisom" className="py-16 lg:py-20 bg-[#111215] text-[#F4F5F7] relative border-b border-[#2A2D36]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-black font-heading tracking-tight text-[#F4F5F7] uppercase">
            Qui Som: Passió, Ciència i Seguretat al Ral·li
          </h2>
          <p className="text-[#9CA3AF] text-sm sm:text-base mt-3 leading-relaxed">
            Fundada el 2004 al costat de les corbes del Circuit de Barcelona-Catalunya, <strong className="text-[#F4F5F7]">PreparadorsEsportius S.A.</strong> va néixer amb un propòsit clar: apropar els estàndards de seguretat i enginyeria del WRC a tots els pilots, copilots i equips de ral·li.
          </p>
        </div>

        {/* 2-Column Story & Rally Team Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-6 space-y-5">
            <h3 className="text-2xl font-bold font-heading text-[#F4F5F7]">
              T'ajudem a perfeccionar el teu cotxe de ral·li
            </h3>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              No som un simple distribuïdor d'accessoris. Som un equip de competició en actiu format per enginyers mecànics, preparadors de xassís i tècnics de parc d'assistència que treballem directament sobre el terreny amb tu per portar el teu vehicle al següent nivell.
            </p>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              Analitzem el comportament real del teu cotxe en tram per ajustar-ne cada detall clau: calibratge d'electrònica i mapes al nostre banc de potència 4x4, posada a punt de suspensions i geometries per a asfalt o terra, equilibrat de pesos per roda, millora de frenada i alleugeriment estructural.
            </p>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              A més, seleccionem i instal·lem exclusivament recanvis i equipament FIA traçable compatibles amb la teva muntura específica perquè guanyis confiança, tracció i dècimes al cronòmetre des del primer tram fins a l'arribada al parc tancat.
            </p>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="rounded-2xl overflow-hidden border border-[#2A2D36] bg-[#1C1E24] shadow-2xl">
              <div className="relative">
                <img
                  src="/assets/team_rally.jpg"
                  alt="Aquests som nosaltres: equip de competició de ral·li de PreparadorsEsportius S.A."
                  className="w-full h-72 sm:h-80 object-cover object-center"
                />
              </div>
              <div className="p-4 sm:p-5 border-t border-[#2A2D36] bg-[#1C1E24]">
                <div className="flex items-center gap-2 text-[#F4F5F7] font-bold text-sm">
                  <Users className="w-4 h-4 text-[#E10600] shrink-0" />
                  <span>Aquests som nosaltres: el nostre equip de competició de ral·li</span>
                </div>
                <p className="text-xs text-[#9CA3AF] mt-1.5 leading-relaxed">
                  Tècnics, enginyers de pista i pilots de <strong className="text-[#F4F5F7]">PreparadorsEsportius S.A.</strong> al parc d'assistència amb el nostre cotxe de ral·li, traslladant l'experiència directa dels trams a la preparació del teu vehicle des de Montmeló.
                </p>
                <div className="flex items-center gap-1.5 text-[11px] text-[#9CA3AF] mt-2">
                  <MapPin className="w-3.5 h-3.5 text-[#FFD100] shrink-0" />
                  <span>Base Tècnica: Circuit de Barcelona-Catalunya, Montmeló</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Accreditations & Core Capabilities */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#FFD100]">
              Certificacions i Especialitats Oficials
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#F4F5F7] uppercase mt-1">
              Homologació FIA, Electrònica 4x4 i Taller Certificat
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 1. Rally Motorsport Homologat FIA 2026/2027 */}
            <div className="bg-[#1C1E24] p-6 rounded-2xl border border-[#E10600] transition-colors flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#111215] border border-[#E10600] text-[11px] font-bold font-mono text-[#E10600]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    RALLY MOTORSPORT · FIA 2026/2027
                  </span>
                </div>
                <h4 className="text-lg font-bold text-[#F4F5F7] font-heading">
                  Equipament Homologat FIA de Darrera Generació
                </h4>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  Treballem exclusivament amb material certificat per a la temporada 2026/2027 sota les normatives més estrictes de seguretat passiva i activa: baquets de carboni (FIA 8855-2021 fins a 42G), arnesos de 6 punts (FIA 8853-2016) i extinció automàtica amb gas net Novec 1230 (FIA 8865-2015).
                </p>
              </div>
              <ul className="space-y-1.5 pt-3 border-t border-[#2A2D36] text-[11px] text-[#F4F5F7]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FFD100] shrink-0" />
                  <span>Etiqueta hologràfica i número de sèrie traçable FIA</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FFD100] shrink-0" />
                  <span>Vigències oficials de fins a 10 anys per a WRC, ERC i S-CER</span>
                </li>
              </ul>
            </div>

            {/* 2. Reprogramacions d'ECU a Banc 4x4 */}
            <div className="bg-[#1C1E24] p-6 rounded-2xl border border-[#2A2D36] hover:border-[#FFD100] transition-colors flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#111215] border border-[#FFD100] text-[11px] font-bold font-mono text-[#FFD100]">
                    <Cpu className="w-3.5 h-3.5" />
                    REPROGRAMACIONS ECU · BANC 4X4
                  </span>
                </div>
                <h4 className="text-lg font-bold text-[#F4F5F7] font-heading">
                  Calibració Electrònica a Mida en Temps Real
                </h4>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  El nostre departament d'electrònica desenvolupa cartografies personalitzades per a centraletes ECU i TCU sobre el nostre banc de potència 4x4 sincronitzat (fins a 1.200 CV), garantint màxima fiabilitat tèrmica i guany real de potència i parell motor.
                </p>
              </div>
              <ul className="space-y-1.5 pt-3 border-t border-[#2A2D36] text-[11px] text-[#F4F5F7]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FFD100] shrink-0" />
                  <span>Stage 1, Stage 2 i Stage 3 amb multimapa (Asfalt / Terra)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FFD100] shrink-0" />
                  <span>Anti-Lag System (ALS), Launch Control i gràfica abans/després</span>
                </li>
              </ul>
            </div>

            {/* 3. Taller Certificat Annex J FIA Art. 253 */}
            <div className="bg-[#1C1E24] p-6 rounded-2xl border border-[#2A2D36] hover:border-[#E10600] transition-colors flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#111215] border border-[#FFD100] text-[11px] font-bold font-mono text-[#FFD100]">
                    <FileCheck2 className="w-3.5 h-3.5" />
                    TALLER CERTIFICAT · ANNEX J ART. 253
                  </span>
                </div>
                <h4 className="text-lg font-bold text-[#F4F5F7] font-heading">
                  Construcció Estructural i Passaport Tècnic
                </h4>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  Estem acreditats per al disseny CAD, conformat per mandrí i soldadura TIG d'arcs de seguretat multipunt en acer aeronàutic al Crom-Molibdè 25CrMo4, complint al mil·límetre els requisits de l'Article 253 de l'Annex J de la FIA.
                </p>
              </div>
              <ul className="space-y-1.5 pt-3 border-t border-[#2A2D36] text-[11px] text-[#F4F5F7]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FFD100] shrink-0" />
                  <span>Dossier de soldador homologat i assajos no destructius</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FFD100] shrink-0" />
                  <span>Tramitació directa de Passaport Tècnic davant FCA i RFEDA</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 4 Pillars of Excellence */}
        <div className="mb-16">
          <h3 className="text-xl font-bold font-heading text-[#F4F5F7] uppercase text-center mb-8">
            Els Quatre Pilars del Nostre Compromís Esportiu
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPANY_VALUES.map((item, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-[#1C1E24] border border-[#2A2D36] hover:border-[#E10600] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 w-fit rounded-xl bg-[#111215] border border-[#2A2D36] mb-4">
                    {iconMap[item.iconName] || <Award className="w-6 h-6 text-[#E10600]" />}
                  </div>
                  <h4 className="font-bold text-base text-[#F4F5F7] mb-2 font-heading">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#2A2D36] flex items-center gap-1.5 text-[11px] text-[#FFD100] font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Auditat anualment</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Facilities Cards */}
        <div className="mb-16">
          <h3 className="text-xl font-bold font-heading text-[#F4F5F7] uppercase text-center mb-8">
            Instal·lacions & Equipament d'Avantguarda
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {facilities.map((fac, fIdx) => (
              <div 
                key={fIdx}
                className="bg-[#1C1E24] p-6 rounded-2xl border border-[#2A2D36] hover:border-[#FFD100] transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#FFD100] bg-[#111215] px-2.5 py-1 rounded border border-[#2A2D36] inline-block mb-3">
                    {fac.tag}
                  </span>
                  <h4 className="text-lg font-bold text-[#F4F5F7] font-heading mb-2">
                    {fac.title}
                  </h4>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed">
                    {fac.description}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#2A2D36] flex items-center justify-between text-xs text-[#9CA3AF]">
                  <span className="flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#9CA3AF]" /> Disponible per equips
                  </span>
                  <span className="text-[#E10600] font-semibold">Reserva prèvia</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certified Team Section */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-8">
            <h3 className="text-xl font-bold font-heading text-[#F4F5F7] uppercase">
              Equip Tècnic Especialitzat
            </h3>
            <p className="text-xs text-[#9CA3AF] mt-1">
              Enginyers i tècnics formats directament sota les directrius tècniques de la FIA.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member, mIdx) => (
              <div
                key={mIdx}
                className="bg-[#1C1E24] p-5 rounded-xl border border-[#2A2D36] flex items-center gap-4 hover:border-[#FFD100] transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-[#E10600] flex items-center justify-center font-bold text-[#F4F5F7] text-base shrink-0 font-heading">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h5 className="text-sm font-bold text-[#F4F5F7] truncate">{member.name}</h5>
                  </div>
                  <p className="text-xs text-[#FFD100] font-medium leading-tight">{member.role}</p>
                  <p className="text-[11px] text-[#9CA3AF] mt-1">{member.experience}</p>
                  <span className="inline-block mt-1 text-[10px] text-[#F4F5F7] font-mono">
                    ✓ {member.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
