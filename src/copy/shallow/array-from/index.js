const ingredients = [
  "noodles",
  {
    list: ["eggs", "flour", "water"],
    data: {
      content: {
        name: { firstName: "fff" },
      },
    },
  },
];

const ingredientsCopy = Array.from(ingredients);
console.log(ingredientsCopy);

ingredientsCopy[0] = "rice noodles";
console.log("ingredients[0]:", ingredients[0]);
console.log("ingredientsCopy[0]:", ingredientsCopy[0]);

ingredientsCopy[1].data.content.name.firstName = "ggg";
console.log("ingredients[1].data:", ingredients[1].data);
console.log("ingredientsCopy[1].data:", ingredientsCopy[1].data);
