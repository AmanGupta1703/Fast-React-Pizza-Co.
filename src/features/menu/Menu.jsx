import { useLoaderData } from "react-router-dom";

import { MenuItem } from "../";
import { getMenu } from "../../services/apiRestaurant";

function Menu() {
  const data = useLoaderData();

  return (
    <ul className="divide-y divide-stone-200 border-b border-stone-200 px-3">
      {data.map((item) => (
        <MenuItem key={item.id} {...item} />
      ))}
    </ul>
  );
}

export default Menu;

export async function loader() {
  const data = await getMenu();
  return data;
}
