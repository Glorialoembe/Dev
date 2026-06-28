import { useState } from "react";
import { useForm } from "react-hook-form";

type ContactFormValues = {
  nom: string;
  prenom: string;
  email: string;
  sujet: string;
  message: string;
};

export default function App() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    defaultValues: {
      nom: "",
      prenom: "",
      email: "",
      sujet: "",
      message: "",
    },
  });

  const [submitted, setSubmitted] = useState<string>("");

  const onSubmit = async (values: ContactFormValues) => {
    // mock submit
    setSubmitted(JSON.stringify(values, null, 2));
    reset();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 ">
      <div className="w-full max-w-2xl bg-blue-300 backdrop-blur rounded-2xl shadow-xl border border-black/5 p-6 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
          Contacter nous
        </h2>
        <p className="text-slate-600 mb-6">
          Remplissez le formulaire et envoyez votre message.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-800">Nom</label>
              <input
                {...register("nom", {
                  required: "Nom requis",
                  maxLength: {
                    value: 30,
                    message: "Nom trop long (max 30)",
                  },
                })}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-pink-400"
                placeholder="Votre nom"
                autoComplete="family-name"
              />
              {errors.nom && (
                <span className="text-xs text-red-500">{errors.nom.message}</span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-800">Prénom</label>
              <input
                {...register("prenom", {
                  required: "Prénom requis",
                  maxLength: {
                    value: 30,
                    message: "Prénom trop long (max 30)",
                  },
                })}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-pink-400"
                placeholder="Votre prénom"
                autoComplete="given-name"
              />
              {errors.prenom && (
                <span className="text-xs text-red-500">{errors.prenom.message}</span>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-slate-800">Email</label>
            <input
              type="email"
              {...register("email", {
                required: "Email requis",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Format email invalide",
                },
                maxLength: {
                  value: 80,
                  message: "Email trop long (max 80)",
                },
              })}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-pink-400"
              placeholder="vous@exemple.com"
              autoComplete="email"
            />
            {errors.email && (
              <span className="text-xs text-red-500">{errors.email.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-slate-800">Sujet</label>
            <input
              {...register("sujet", {
                required: "Sujet requis",
                maxLength: {
                  value: 50,
                  message: "Sujet trop long (max 50)",
                },
              })}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-pink-400"
              placeholder="Ex: Demande d'information"
            />
            {errors.sujet && (
              <span className="text-xs text-red-500">{errors.sujet.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-slate-800">Message</label>
            <textarea
              {...register("message", {
                required: "Message requis",
                maxLength: {
                  value: 500,
                  message: "Message trop long (max 500)",
                },
              })}
              rows={5}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-pink-400 resize-none"
              placeholder="Écrivez votre message..."
            />
            {errors.message && (
              <span className="text-xs text-red-500">{errors.message.message}</span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center rounded-xl bg-black text-white px-5 py-3 font-semibold hover:bg-slate-900 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Envoi..." : "Envoyer"}
            </button>

            <button
              type="button"
              onClick={() => {
                reset();
                setSubmitted("");
              }}
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold hover:bg-slate-50"
            >
              Effacer
            </button>
          </div>
        </form>

        {submitted && (
          <div className="mt-6 rounded-xl bg-slate-900 text-slate-100 p-4 overflow-auto">
            <p className="text-sm font-semibold mb-2">Données envoyées (mock)</p>
            <pre className="text-xs whitespace-pre-wrap">{submitted}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

