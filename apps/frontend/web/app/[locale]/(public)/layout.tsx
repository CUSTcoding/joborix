import Footer from "@/components/layout/Footer";
import Headers from "@/components/layout/header";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Headers/>
      {children}
      <Footer />
    </>
  );
}
