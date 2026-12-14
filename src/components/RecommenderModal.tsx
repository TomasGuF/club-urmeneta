import { ArrowLeft, CalendarCheck, RefreshCw, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { formatCLP } from '@/data/config';
import {
  generateRecommendation,
  type PeopleOption,
  type PlanOption,
  type PreferenceOption,
  type RecommendationResult,
} from '@/utils/recommender';

interface RecommenderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReserveWithSuggestion: (params: { guests: string; notes: string }) => void;
}

const PEOPLE_OPTIONS: Array<{ value: PeopleOption; label: string; hint: string }> = [
  { value: '1', label: '1 persona', hint: 'En barra o salón' },
  { value: '2', label: '2 personas', hint: 'Ideal para compartir' },
  { value: '3-4', label: '3 a 4 personas', hint: 'Mesa de amigos' },
  { value: '5+', label: '5 o más', hint: 'Grupo grande' },
];

const PLAN_OPTIONS: Array<{ value: PlanOption; label: string; hint: string }> = [
  { value: 'picar', label: 'Picar y tomar algo', hint: 'Tablas, ceviche, gyozas y cócteles' },
  { value: 'cenar', label: 'Cena completa', hint: 'Burgers Angus, veggie, sushi o sándwiches' },
  { value: 'previa', label: 'Noche larga en barra', hint: 'Mesa abundante para compartir' },
];

const PREFERENCE_OPTIONS: Array<{ value: PreferenceOption; label: string; hint: string }> = [
  { value: 'all', label: 'De todo', hint: 'Burgers, sushi, tablas y barra' },
  { value: 'share', label: 'Todo al centro', hint: 'Tablas, rolls, papas y ceviche' },
  { value: 'vegetarian', label: 'Vegetariano', hint: 'Plant based, veggie y cócteles' },
];

function mapPeopleToGuestOption(people: PeopleOption | null): string {
  if (people === '1' || people === '2') return '2 personas';
  if (people === '3-4') return '4 personas';
  if (people === '5+') return '6 personas';
  return '4 personas';
}

export function RecommenderModal({
  isOpen,
  onClose,
  onReserveWithSuggestion,
}: RecommenderModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [people, setPeople] = useState<PeopleOption | null>(null);
  const [plan, setPlan] = useState<PlanOption | null>(null);
  const [preference, setPreference] = useState<PreferenceOption | null>(null);
  const [seenSignatures, setSeenSignatures] = useState<string[]>([]);
  const [result, setResult] = useState<RecommendationResult | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resetWizard = () => {
    setStep(1);
    setPeople(null);
    setPlan(null);
    setPreference(null);
    setSeenSignatures([]);
    setResult(null);
  };

  const handleClose = () => {
    resetWizard();
    onClose();
  };

  const handleSelectPeople = (val: PeopleOption) => {
    setPeople(val);
    setStep(2);
  };

  const handleSelectPlan = (val: PlanOption) => {
    setPlan(val);
    setStep(3);
  };

  const handleSelectPreference = (val: PreferenceOption) => {
    setPreference(val);
    if (!people || !plan) return;
    const rec = generateRecommendation({ people, plan, preference: val }, []);
    setSeenSignatures([rec.signature]);
    setResult(rec);
    setStep(4);
  };

  const handleTryAnother = () => {
    if (!people || !plan || !preference) return;
    const rec = generateRecommendation(
      { people, plan, preference },
      seenSignatures
    );
    const nextSeen = seenSignatures.includes(rec.signature)
      ? [rec.signature]
      : [...seenSignatures, rec.signature];
    setSeenSignatures(nextSeen);
    setResult(rec);
  };

  const handleReserve = () => {
    if (!result) return;
    const summary = result.entries
      .map((e) => `${e.quantity}x ${e.item.name}`)
      .join(', ');
    onReserveWithSuggestion({
      guests: mapPeopleToGuestOption(people),
      notes: `Idea para la mesa: ${summary}`,
    });
    resetWizard();
    onClose();
  };

  const progressPct = step === 4 ? 100 : (step / 3) * 100;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040505]/85 p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Ayúdame a elegir"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="w-full max-w-lg overflow-hidden rounded-3xl bg-[#111312] text-[#F2F2EE]">
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <div className="flex items-center gap-3">
            {step > 1 ? (
              <Button
                variant="iconDark"
                size="icon-sm"
                onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : 1))}
                aria-label="Volver al paso anterior"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
              </Button>
            ) : null}
            <p className="eyebrow text-[#C8B674]">
              {step <= 3 ? `PASO ${step} DE 3` : 'NUESTRA PROPUESTA'}
            </p>
          </div>
          <Button
            variant="iconDark"
            size="icon-sm"
            onClick={handleClose}
            aria-label="Cerrar recomendador"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </Button>
        </div>

        <div className="h-1 w-full bg-[#1C1F1E]">
          <div
            className="h-full bg-[#C8B674] transition-[width] duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="p-6">
          {step === 1 ? (
            <div>
              <h3 className="font-display text-2xl font-bold text-[#F2F2EE]">
                ¿Cuántos son?
              </h3>
              <p className="mt-1 text-sm text-[#9D9F9A]">
                Armamos una sugerencia de mesa para que nadie se quede corto.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PEOPLE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelectPeople(opt.value)}
                    className="group cursor-pointer rounded-2xl bg-[#181A19] p-4 text-left transition-colors duration-200 hover:bg-[#103734] hover:text-[#F2F2EE]"
                  >
                    <p className="font-display text-base font-semibold group-hover:text-[#E3D5A0]">
                      {opt.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#9D9F9A] group-hover:text-[#D5DFDC]">
                      {opt.hint}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div>
              <h3 className="font-display text-2xl font-bold text-[#F2F2EE]">
                ¿Cuál es el plan hoy?
              </h3>
              <p className="mt-1 text-sm text-[#9D9F9A]">
                Ajustamos el balance entre burgers, sushi, tablas y barra.
              </p>
              <div className="mt-6 space-y-2.5">
                {PLAN_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelectPlan(opt.value)}
                    className="group block w-full cursor-pointer rounded-2xl bg-[#181A19] p-4 text-left transition-colors duration-200 hover:bg-[#103734] hover:text-[#F2F2EE]"
                  >
                    <p className="font-display text-base font-semibold group-hover:text-[#E3D5A0]">
                      {opt.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#9D9F9A] group-hover:text-[#D5DFDC]">
                      {opt.hint}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {step === 3 ? (
            <div>
              <h3 className="font-display text-2xl font-bold text-[#F2F2EE]">
                ¿Alguna preferencia?
              </h3>
              <p className="mt-1 text-sm text-[#9D9F9A]">
                Filtramos nuestra carta según el estilo de la mesa.
              </p>
              <div className="mt-6 space-y-2.5">
                {PREFERENCE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelectPreference(opt.value)}
                    className="group block w-full cursor-pointer rounded-2xl bg-[#181A19] p-4 text-left transition-colors duration-200 hover:bg-[#103734] hover:text-[#F2F2EE]"
                  >
                    <p className="font-display text-base font-semibold group-hover:text-[#E3D5A0]">
                      {opt.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#9D9F9A] group-hover:text-[#D5DFDC]">
                      {opt.hint}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {step === 4 && result ? (
            <div>
              <h3 className="font-display text-2xl font-bold text-[#F2F2EE]">
                {result.headline}
              </h3>

              <div className="mt-5 space-y-2.5">
                {result.entries.map((entry) => (
                  <div
                    key={entry.item.id}
                    className="flex items-start justify-between gap-4 rounded-2xl bg-[#181A19] px-4 py-3.5"
                  >
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#C8B674]">
                        {entry.role}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#F2F2EE]">
                        {entry.quantity}x {entry.item.name}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-semibold tabular-nums text-[#F2F2EE]">
                      {formatCLP(entry.item.price * entry.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-baseline justify-between rounded-2xl bg-[#0F2C29] px-5 py-4 text-[#F2F2EE]">
                <span className="text-xs uppercase tracking-[0.16em] text-[#C2CECB]">
                  Estimado en mesa
                </span>
                <span className="font-display text-xl font-bold tabular-nums text-[#E3D5A0]">
                  {formatCLP(result.total)}
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <Button variant="primary" size="lg" onClick={handleReserve} className="flex-1">
                  <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
                  <span>Reservar mesa</span>
                </Button>
                <Button variant="darkSurface" size="lg" onClick={handleTryAnother}>
                  <RefreshCw className="h-4 w-4" strokeWidth={1.6} />
                  <span>Otra opción</span>
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
