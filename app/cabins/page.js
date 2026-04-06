// basically each page in NextJS is simply a React component (server component) that
// whatever JS write in this file will be rendered on the server and sent to the client as HTML, and then hydrated on the client side to make it interactive
// we export from a page.js file, which needs to be inside of some folder
import Counter from "../components/counter";
export default async function Page() {
  const res = await fetch("https://dummyjson.com/users");
  const data = await res.json();

  return (
    <div>
      <h1>Cabins Page</h1>
      <ul>
        {data.users.map((user) => (
          <li key={user.id}>{user.username}</li>
        ))}
      </ul>
      <Counter users={data.users} />
    </div>
  );
}
