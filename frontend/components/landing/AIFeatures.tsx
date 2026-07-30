"use client";

import { motion } from "framer-motion";
import {
  Mic,
  Camera,
  ScanText,
  Languages,
  MessageCircle,
  Monitor,
} from "lucide-react";

const features = [
  {
    icon: Mic,
    title: "Voice Translation",
    desc: "Dịch giọng nói hai chiều theo thời gian thực với độ trễ cực thấp.",
  },
  {
    icon: Camera,
    title: "Camera Translation",
    desc: "Dịch bảng hiệu, tài liệu, menu bằng camera AI.",
  },
  {
    icon: ScanText,
    title: "OCR Document",
    desc: "Quét văn bản và dịch ngay lập tức.",
  },
  {
    icon: Languages,
    title: "100+ Languages",
    desc: "Hỗ trợ hơn 100 ngôn ngữ trên toàn thế giới.",
  },
  {
    icon: MessageCircle,
    title: "Chat Translation",
    desc: "Dịch hội thoại Messenger, Telegram và Website.",
  },
  {
    icon: Monitor,
    title: "Screen Sharing",
    desc: "Dịch trực tiếp khi chia sẻ màn hình trong cuộc họp.",
  },
];

export default function AIFeatures() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <p className="mb-4 uppercase tracking-[0.35em] text-zinc-500">
            AI FEATURES
          </p>

          <h2 className="text-5xl font-black tracking-tight text-black">
            Everything powered by AI.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-zinc-600">
            LangPost tích hợp nhiều công nghệ AI hiện đại giúp bạn giao tiếp,
            dịch thuật và làm việc với mọi ngôn ngữ.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="
                  rounded-3xl
                  border
                  border-zinc-200
                  bg-white
                  p-8
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-black
                  hover:shadow-2xl
                "
              >
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-black text-white">
                  <Icon size={30} />
                </div>

                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 leading-8 text-zinc-600">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}