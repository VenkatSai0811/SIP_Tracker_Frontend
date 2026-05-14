import Header from "@/app/components/header";
import Footer from "@/app/components/footer";

export const metadata = {
  title: "Login - KFintech",
  description: "Login to the KFintech investor portal",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="h-screen flex flex-col">
        <Header />
        <div className="flex flex-row flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
