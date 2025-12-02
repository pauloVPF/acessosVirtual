import Image from "next/image";
import Background from "./components/background";
import Linux from "./components/linux";
import Windows from "./components/windows";
import { SiRustdesk } from "react-icons/si";

export default function Home() {
  return (
    <Background>
      <main className="flex flex-col justify-center items-center w-full min-h-screen">
        <span
          id="blur"
          className="absolute bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl rounded-4xl z-1 p-8"
        >
          <Image
            src="/logo-virtual.png"
            alt="Logo Virtual"
            width={750}
            height={200}
            className="max-w-[80%] h-auto mx-auto pointer-events-none"
          />

          <h1 className="mb-10 text-3xl md:text-6xl lg:text-[60px] font-bold tracking-tight text-heading text-center text-white">
            Instalador Acessos:
            <br />
            <a
              href="https://rustdesk.com/"
              target="_blank"
              className="inline-flex justify-center items-center gap-3 mt-2"
            >
              <SiRustdesk className="text-[lenght:20px]" />

              <span>RustDesk</span>
            </a>
          </h1>

          <div
            id="div-row"
            className="flex flex-col md:flex-row gap-10 md:gap-24 items-center"
          >
            <Windows />
            <Linux />
          </div>
          <footer className="text-white mt-12 text-xl text-center">
            &copy; 2025 Virtual Informatica | Desenvolvido por: Paulo Victor{" "}
          </footer>
        </span>
      </main>
    </Background>
  );
}
