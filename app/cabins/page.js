// basically each page in NextJS is simply a React component (server component) that
// whatever JS write in this file will be rendered on the server and sent to the client as HTML,
// and then hydrated on the client side to make it interactive
// we export from a page.js file, which needs to be inside of some folder

import { getCabins } from "../_lib/data-service";

import CabinCard from "../_components/CabinCard";

export const metadata = {
  title: "Cabins",
};

export default async function Page() {
  // CHANGE
  const cabins = await getCabins();

  return (
    <div>
      <h1 className="text-4xl mb-5 text-accent-400 font-medium">
        Our Luxury Cabins
      </h1>
      <p className="text-primary-200 text-lg mb-10">
        Cozy yet luxurious cabins, located right in the heart of the Italian
        Dolomites. Imagine waking up to beautiful mountain views, spending your
        days exploring the dark forests around, or just relaxing in your private
        hot tub under the stars. Enjoy nature beauty in your own little home
        away from home. The perfect spot for a peaceful, calm vacation. Welcome
        to paradise.
      </p>

      {cabins.length > 0 && (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
          {cabins.map((cabin) => (
            <CabinCard cabin={cabin} key={cabin.id} />
          ))}
        </div>
      )}
    </div>
  );
}
