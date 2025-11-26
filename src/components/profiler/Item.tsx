import React from "react";
export const Item = React.memo(({ name }:{name:string}) => {
  console.log("Render:", name);
  return <li>{name}</li>;
});