"use client";

import {
  Mic,
  Languages,
  MonitorUp
} from "lucide-react";

const features = [

  {
    icon:Mic,
    title:"Voice Translation",
    desc:"Realtime AI voice."
  },

  {
    icon:Languages,
    title:"100+ Languages",
    desc:"Communicate globally."
  },

  {
    icon:MonitorUp,
    title:"Live Subtitle",
    desc:"Subtitle while talking."
  }

];

export default function FeatureCards(){

  return(

    <section className="bg-white py-7">

      <div className="mx-auto grid max-w-7xl gap-8 px-8 md:grid-cols-3">

        {

          features.map((item)=>{

            const Icon=item.icon;

            return(

              <div

                key={item.title}

                className="
                rounded-3xl
                border
                border-zinc-200
                p-10
                transition
                duration-300
                hover:-translate-y-2
                hover:shadow-2xl
                "

              >

                <Icon size={40}/>

                <h3 className="mt-8 text-2xl font-bold">

                  {item.title}

                </h3>

                <p className="mt-4 text-zinc-600">

                  {item.desc}

                </p>

              </div>

            )

          })

        }

      </div>

    </section>

  );

}