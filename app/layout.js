import Logo from "@/app/_components/Logo";
import Navigation from "@/app/_components/Navigation";
import Header from "@/app/_components/Header";

import { Josefin_Sans } from "next/font/google";

import "@/app/_styles/globals.css";

const josefin = Josefin_Sans({ subsets: ["latin"], display: "swap" });

export const metadata = {
  // title: "The Wild Oasis",
  title: {
    template: "%s / The Wild Oasis",
    default: "Welcome / The Wild Oasis",
  },
  description:
    "Discover your perfect getaway at The Wild Oasis, where nature meets comfort. Explore our cozy cabins, serene surroundings, and unforgettable experiences. Book your escape today!",
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body
        className={`${josefin.className} bg-primary-950 text-primary-100 min-h-screen flex flex-col relative`}
      >
        <Header />

        <div className="flex-1 px-8 py-12 grid">
          <main className="max-w-7xl mx-auto w-full">{children}</main>
        </div>
      </body>
    </html>
  );
}

// And now the last thing that I wanted to say is that this layout, just like all the pages, are actually something that we call server components.
// So there are components that run or are rendered right on the server.
// And that's something entirely new for us. It's a completely new paradigm in React.
// And so let's actually finally learn what React server components are in the next lecture.
