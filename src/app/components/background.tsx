export default function Background({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <div
        className="absolute inset-0 bg-cover bg-no-repeat bg-center pointer-events-none"
        style={{ backgroundImage: "url('./background.png')" }}
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}
