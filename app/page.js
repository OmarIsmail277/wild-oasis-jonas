import Link from "next/link";

export default function Page() {
  return (
    <div>
      <h1>The Wild Oasis Home - Welcome!</h1>
      <Link href="/cabins">Explore luxury cabins</Link>
    </div>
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
