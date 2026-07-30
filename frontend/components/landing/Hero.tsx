"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-zinc-100 blur-3xl opacity-60" />
      </div>

<div className="mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-6 pt-28 pb-20 text-center md:px-12 md:pt-36 lg:px-20 lg:pt-28">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .5 }}
          className="mb-8 rounded-full border border-zinc-200 bg-zinc-50 px-5 py-2 text-sm font-medium text-zinc-600"
        >
          ✨ AI Translation Platform
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          className="max-w-5xl text-5xl font-black tracking-tight text-zinc-900 md:text-7xl lg:text-8xl"
        >
          Break the
          <br />
          Language Barrier.
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .25 }}
          className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600 md:text-xl"
        >
          LangPost giúp bạn giao tiếp với mọi người trên thế giới
          bằng AI Voice Translation, Live Subtitle,
          Screen Sharing và Chat Translation theo thời gian thực.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .45 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            className="
              inline-flex items-center gap-2
              rounded-2xl
              bg-black
              px-7
              py-4
              text-base
              font-semibold
              text-white
              transition-all
              duration-300
              hover:-translate-y-1
              hover:bg-zinc-800
            "
          >
            Start Free
            <ArrowRight size={18} />
          </button>

          <button
            className="
              inline-flex items-center gap-2
              rounded-2xl
              border
              border-zinc-300
              bg-white
              px-7
              py-4
              text-base
              font-semibold
              text-zinc-900
              transition-all
              duration-300
              hover:bg-zinc-100
            "
          >
            <PlayCircle size={18} />
            See Demo
          </button>
        </motion.div>

        {/* Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .6 }}
          className="mt-12 w-full max-w-6xl"
        >
          <div
            className="
              overflow-hidden
              rounded-[32px]
              border
              border-zinc-200
              bg-white
              shadow-2xl
            "
          >
            {/* Browser Bar */}
            <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-50 px-6 py-4">
              <div className="h-3 w-3 rounded-full bg-red-400" />
              <div className="h-3 w-3 rounded-full bg-yellow-400" />
              <div className="h-3 w-3 rounded-full bg-green-400" />

              <div className="ml-6 rounded-lg bg-white px-4 py-1 text-sm text-zinc-500 shadow-sm">
                app.langpost.ai
              </div>
            </div>

            {/* Demo */}
            <div className="grid gap-8 p-12 md:grid-cols-2">

              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-zinc-400">
                  LIVE VOICE
                </p>

                <h3 className="mt-5 text-3xl font-bold">
                  Hello 👋
                </h3>

                <p className="mt-4 text-zinc-500">
                  Xin chào, rất vui được gặp bạn.
                </p>
              </div>

              <div className="rounded-3xl bg-zinc-100 p-8">
                <div className="mb-5 h-4 w-40 rounded bg-zinc-300" />
                <div className="mb-3 h-3 rounded bg-zinc-300" />
                <div className="mb-3 h-3 w-5/6 rounded bg-zinc-300" />
                <div className="mb-3 h-3 w-4/6 rounded bg-zinc-300" />
                <div className="mt-8 h-36 rounded-2xl bg-white shadow-inner" />
              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}