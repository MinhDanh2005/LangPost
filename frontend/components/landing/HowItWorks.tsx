"use client";

import { motion } from "framer-motion";
import {
  Link2,
  Mic,
  Languages,
} from "lucide-react";

const steps = [
  {
    icon: Link2,
    title: "Connect",
    desc: "Mời người khác tham gia cuộc trò chuyện hoặc chia sẻ màn hình chỉ với một liên kết.",
  },
  {
    icon: Mic,
    title: "Speak",
    desc: "Nói bằng ngôn ngữ của bạn. LangPost nhận diện giọng nói theo thời gian thực.",
  },
  {
    icon: Languages,
    title: "Understand",
    desc: "AI dịch tức thì thành giọng nói, văn bản và phụ đề cho cả hai bên.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-6">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-zinc-500">
            HOW IT WORKS
          </p>

          <h2 className="text-5xl font-black tracking-tight text-zinc-900">
            Translation in
            <br />
            three simple steps.
          </h2>
        </motion.div>

        <div className="grid gap-16 lg:grid-cols-2">

          {/* LEFT */}

          <div className="space-y-8">

            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * .15 }}
                  className="
                    flex
                    gap-6
                    rounded-3xl
                    border
                    border-zinc-200
                    bg-white
                    p-8
                    shadow-sm
                    transition
                    duration-300
                    hover:-translate-y-1
                    hover:shadow-xl
                  "
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-black text-white">
                    <Icon size={28} />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-zinc-600 leading-7">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="
              flex
              items-center
              justify-center
            "
          >
            <div
              className="
                w-full
                rounded-[36px]
                border
                border-zinc-200
                bg-gradient-to-br
                from-white
                to-zinc-100
                p-10
                shadow-2xl
              "
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-semibold">
                  Live Translation
                </span>

                <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
                  ● Online
                </span>
              </div>

              <div className="space-y-5">

                <div className="rounded-2xl bg-black p-5 text-white">
                  🇻🇳 Xin chào, bạn khỏe không?
                </div>

                <div className="rounded-2xl bg-white p-5 shadow">
                  🇺🇸 Hello, how are you?
                </div>

                <div className="rounded-xl bg-zinc-200 p-4">
                  🎤 Listening...
                </div>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}