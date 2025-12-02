import { FaLinux, FaDownload } from "react-icons/fa";

export default function Linux() {
  return (
    <div id="Linux" className="px-18 py-12 bg-white rounded-2xl shadow-2xl">
      <h3 className="flex flex-col justify-center items-center gap-2 text-4xl mb-5 text-black">
        <FaLinux className="text-8xl" /> Linux
      </h3>
      <a
        className="flex justify-center items-center gap-3 text-2xl bg-[#2ECC71] text-white p-2 rounded-xl w-48 transition-all duration-300 ease-in-out hover:bg-[#27ae60] hover:scale-105"
        href="https://rustdesk.com/docs/en/client/linux/"
        target="_blank"
      >
        <FaDownload className="transition-transform duration-300 group-hover:translate-x-1" />
        Download
      </a>
    </div>
  );
}
