import { FaWindows, FaDownload } from "react-icons/fa";

export default function Windows() {
  return (
    <div id="Windows" className="px-18 py-12 bg-white rounded-2xl shadow-2xl">
      <h3 className="flex flex-col justify-center items-center gap-2 text-4xl mb-5 text-[#0077DB]">
        <FaWindows className="text-8xl" /> Windows
      </h3>

      <a
        className="flex justify-center items-center gap-3 text-2xl bg-[#2ECC71] text-white p-2 rounded-xl w-48 transition-all duration-300 ease-in-out hover:bg-[#27ae60] hover:scale-105"
        href="/RustDeskVirtualInformaticaInstaller.exe"
      >
        <FaDownload className="transition-transform duration-300 group-hover:translate-x-1" />
        Download
      </a>
    </div>
  );
}
