"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, CheckCircle2, Clock, MapPin, Phone, Users } from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { BrandData, ContactData } from "@/types/template.type";

export default function ContactSection() {
  const [selectedZone, setSelectedZone] = useState(ContactData.zones[0].id);
  const [seats, setSeats] = useState(2);
  const [hours, setHours] = useState(3);
  const [gamerTag, setGamerTag] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const activeZone =
    ContactData.zones.find((z) => z.id === selectedZone) ?? ContactData.zones[0];

  const isPerRoom = selectedZone === "console" || selectedZone === "bootcamp";
  const estimatedTotal = isPerRoom
    ? activeZone.rate * hours
    : activeZone.rate * seats * hours;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!gamerTag.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="reserve"
      className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#070b24] to-[#060916] py-24 text-white lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 size-[460px] rounded-full bg-[#14f1ff]/10 blur-[160px]"
      />

      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow={ContactData.eyebrow}
              title1={ContactData.title1}
              title2={ContactData.title2}
              description={ContactData.description}
            />

            <div className="mt-10 space-y-4">
              <div className="flex items-start gap-4 rounded-2xl border border-[#38bdf8]/20 bg-[#091124]/90 p-5">
                <MapPin className="mt-0.5 size-5 shrink-0 text-[#14f1ff]" />
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#94a3b8]">
                    ARENA COORDINATES
                  </span>
                  <p className="mt-1 text-sm font-medium text-white">
                    {BrandData.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-[#38bdf8]/20 bg-[#091124]/90 p-5">
                <Clock className="mt-0.5 size-5 shrink-0 text-[#38bdf8]" />
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#94a3b8]">
                    OPERATING HOURS
                  </span>
                  <p className="mt-1 text-sm font-medium text-white">
                    {BrandData.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-[#38bdf8]/20 bg-[#091124]/90 p-5">
                <Phone className="mt-0.5 size-5 shrink-0 text-[#34d399]" />
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#94a3b8]">
                    DIRECT MARSHAL DESK
                  </span>
                  <p className="mt-1 text-sm font-medium text-white">
                    {BrandData.phone} • {BrandData.email}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              className="bg-gradient-to-b from-[#38bdf8]/55 via-[#38bdf8]/25 to-[#14f1ff]/45 p-[2px]"
              style={{
                clipPath: "polygon(0 0, 93% 0, 100% 7%, 100% 100%, 0 100%)",
              }}
            >
              <div
                className="bg-[#070d1d] p-6 md:p-8"
                style={{
                  clipPath: "polygon(0 0, 93% 0, 100% 7%, 100% 100%, 0 100%)",
                }}
              >
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="ticket-confirmed"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center py-10 text-center"
                    >
                      <div className="flex size-16 items-center justify-center rounded-full border border-[#34d399]/50 bg-[#34d399]/15 text-[#34d399]">
                        <CheckCircle2 className="size-8" />
                      </div>
                      <span className="mt-5 font-mono text-xs uppercase tracking-[0.25em] text-[#14f1ff]">
                        RESERVATION TICKET LOCKED
                      </span>
                      <h3 className="mt-2 font-display text-3xl font-bold uppercase text-white">
                        See You On The Floor, {gamerTag}
                      </h3>
                      <p className="mt-3 max-w-md text-sm text-[#94a3b8]">
                        We&apos;ve queued <strong className="text-white">{activeZone.label}</strong> for{" "}
                        <strong className="text-white">
                          {seats} {seats === 1 ? "player" : "players"}
                        </strong>{" "}
                        ({hours} hrs). Confirmation dispatched to{" "}
                        <span className="text-[#14f1ff]">{email}</span>.
                      </p>
                      <div className="mt-6 rounded-2xl border border-[#38bdf8]/30 bg-[#0b152c] px-6 py-4 font-mono text-sm text-[#14f1ff]">
                        ESTIMATED PAY-AT-DESK TOTAL: ${estimatedTotal}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-7 rounded-full border border-[#38bdf8]/40 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#14f1ff]"
                      >
                        Modify Reservation
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="booking-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onSubmit={handleSubmit}
                      className="space-y-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-widest text-[#14f1ff]">
                            STATION CONFIGURATOR
                          </span>
                          <h3 className="font-display text-2xl font-bold text-white">
                            Reserve Your Bay
                          </h3>
                        </div>
                        <div className="rounded-xl border border-[#38bdf8]/40 bg-[#0b152c] px-4 py-2 text-right">
                          <span className="block font-mono text-[10px] uppercase text-[#94a3b8]">
                            ESTIMATED RATE
                          </span>
                          <span className="font-display text-2xl font-bold text-[#14f1ff]">
                            ${estimatedTotal}
                          </span>
                        </div>
                      </div>

                      <div>
                        <label className="mb-2.5 block font-mono text-xs uppercase tracking-wider text-[#94a3b8]">
                          1. Select Arena Zone
                        </label>
                        <div className="grid gap-2.5 sm:grid-cols-2">
                          {ContactData.zones.map((zone) => {
                            const active = zone.id === selectedZone;
                            return (
                              <button
                                key={zone.id}
                                type="button"
                                onClick={() => setSelectedZone(zone.id)}
                                className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition ${
                                  active
                                    ? "border-[#14f1ff] bg-[#14f1ff]/15 text-white"
                                    : "border-white/10 bg-[#0b152c]/70 text-[#94a3b8] hover:border-white/25 hover:text-white"
                                }`}
                              >
                                {zone.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-white/10 bg-[#0b152c]/75 p-4">
                          <span className="flex items-center gap-2 font-mono text-xs uppercase text-[#94a3b8]">
                            <Users className="size-3.5 text-[#38bdf8]" />
                            Squad Size
                          </span>
                          <div className="mt-3 flex items-center justify-between">
                            <button
                              type="button"
                              onClick={() => setSeats((s) => Math.max(1, s - 1))}
                              className="flex size-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-lg text-white hover:border-[#14f1ff]"
                            >
                              -
                            </button>
                            <span className="font-display text-2xl font-bold text-white">
                              {seats} {seats === 1 ? "Rig" : "Rigs"}
                            </span>
                            <button
                              type="button"
                              onClick={() => setSeats((s) => Math.min(10, s + 1))}
                              className="flex size-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-lg text-white hover:border-[#14f1ff]"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-[#0b152c]/75 p-4">
                          <span className="flex items-center gap-2 font-mono text-xs uppercase text-[#94a3b8]">
                            <Calendar className="size-3.5 text-[#14f1ff]" />
                            Session Block
                          </span>
                          <div className="mt-3 flex items-center justify-between">
                            <button
                              type="button"
                              onClick={() => setHours((h) => Math.max(1, h - 1))}
                              className="flex size-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-lg text-white hover:border-[#14f1ff]"
                            >
                              -
                            </button>
                            <span className="font-display text-2xl font-bold text-white">
                              {hours} {hours === 1 ? "Hour" : "Hours"}
                            </span>
                            <button
                              type="button"
                              onClick={() => setHours((h) => Math.min(12, h + 1))}
                              className="flex size-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-lg text-white hover:border-[#14f1ff]"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="gamerTag"
                            className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#94a3b8]"
                          >
                            Gamer Tag / Name
                          </label>
                          <input
                            id="gamerTag"
                            type="text"
                            required
                            value={gamerTag}
                            onChange={(e) => setGamerTag(e.target.value)}
                            placeholder="e.g. Vexen#NA1"
                            className="w-full rounded-xl border border-white/15 bg-[#060916] px-4 py-3 text-sm text-white placeholder-[#64748b] focus:border-[#14f1ff] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="reserveEmail"
                            className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#94a3b8]"
                          >
                            Email For Ticket QR
                          </label>
                          <input
                            id="reserveEmail"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="player@domain.gg"
                            className="w-full rounded-xl border border-white/15 bg-[#060916] px-4 py-3 text-sm text-white placeholder-[#64748b] focus:border-[#14f1ff] focus:outline-none"
                          />
                        </div>
                      </div>

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full rounded-full bg-[#14f1ff] py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#060916] shadow-[0_0_28px_rgba(20,241,255,0.4)] transition hover:bg-[#5ef7ff]"
                      >
                        Lock In Station Reservation &rarr;
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
