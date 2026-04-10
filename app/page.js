import Link from "next/link";
import Image from "next/image";
import bg from "@/public/bg.png";

export default function Page() {
  return (
    <main className="mt-24">
      <Image
        src={bg}
        fill
        placeholder="blur"
        quality={80}
        className="object-cover object-top"
        alt="Mountains and forests with two cabins"
      />

      <div className="relative z-10 text-center">
        <h1 className="text-8xl text-primary-50 mb-10 tracking-tight font-normal">
          Welcome to paradise.
        </h1>
        <Link
          href="/cabins"
          className="bg-accent-500 px-8 py-6 text-primary-800 text-lg font-semibold hover:bg-accent-600 transition-all"
        >
          Explore luxury cabins
        </Link>
      </div>
    </main>
  );
}

/*

The traditoinal anchor tag makes a full page reload, which is not ideal for a single page application like NextJS. 
The Link component from NextJS allows us to navigate between pages without a full page reload, providing a smoother user experience(SPA-LIKE).
-------
How the Link Component Works
Behind the scenes, the Link component applies a few optimization techniques:

1- It prefetches all the routes that are linked on a certain page (only in production), we cannot see this in development mode, 
but in production, NextJS will automatically prefetch the linked pages in the background, 
so when a user clicks on a link, the page loads instantly without any delay.


2- Each page is downloaded separately as a separate chunk, improving performance.
3- Each page visited in the browser is cached temporarily, so as we move around, these pages do not need to be refetched.

Talk about it in detail later insha'Allah, but it's good to have an idea early on that NextJS is providing all of theese nice features.

Now just like React Router, NextJS also provides us with some React hooks for programmtic navigation.
However, these are not going to work in these pages components, because they are server components, and React hooks don't work there.

*/
