"use client";
import Link from "next/link";

export default function HomeList() {
  return (
    <div>
      <div class="flex flex-wrap gap-4 p-6 justify-center text-lg font-serif">
        <a
          href="#"
          class="bg-gray-100 flex-grow text-black border-l-8 border-green-500 rounded-md px-3 py-2 w-full md:w-5/12 lg:w-4/12"
        >
          Computer Science Engineering
          <div class="text-gray-500 font-thin text-sm pt-1">
            <span>Topics: 63</span>
            <span>MCQs: 20697</span>
          </div>
        </a>
        <a
          class="bg-gray-100 flex-grow text-black border-l-8 border-green-500 rounded-md px-3 py-2 w-full md:w-5/12 lg:w-4/12"
          href="#"
        >
          Mechanical Engineering
          <div class="text-gray-500 font-thin text-sm">
            <span>Topics: 48</span>
            <span>MCQs: 18222</span>
          </div>
        </a>

        <a
          class="bg-gray-100 flex-grow text-black border-l-8 border-green-500 rounded-md px-3 py-2 w-full md:w-5/12 lg:w-4/12"
          href="#"
        >
          Electrical Engineering
          <div class="text-gray-500 font-thin text-sm">
            <span>Topics: 40</span>
            <span>MCQs: 9584</span>
          </div>
        </a>
        <a
          class="bg-gray-100 flex-grow text-black border-l-8 border-green-500 rounded-md px-3 py-2 w-full md:w-5/12 lg:w-4/12"
          href="#"
        >
          Electronics and Communication Engineering
          <div class="text-gray-500 font-thin text-sm">
            <span>Topics: 8</span>
            <span>MCQs: 2576</span>
          </div>
        </a>
      </div>
    </div>
  );
}
