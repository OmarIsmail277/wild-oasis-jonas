import Logo from "./components/Logo";
import Navigation from "./components/Navigation";

export const metadata = {
  title: "The Wild Oasis",
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <header>
          <Logo />
          <Navigation />
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}

// And now the last thing that I wanted to say is that this layout, just like all the pages, are actually something that we call server components.
// So there are components that run or are rendered right on the server.
// And that's something entirely new for us. It's a completely new paradigm in React.
// And so let's actually finally learn what React server components are in the next lecture.
