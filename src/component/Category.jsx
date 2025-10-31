import React from "react";
import PrebuildHeading from "./PrebuildHeading";
import Button from "./Button";

const categories = [
  {
    id: 1,
    title: "Fruits & veggies",
    description:
      "Fresh, organic produce sourced daily from local farms. Explore a wide range of seasonal fruits and crisp vegetables.",
    image: "/fruits-and-veggies.png"
  },
  {
    id: 2,
    title: "Dairy & Eggs",
    description:
      "Wholesome dairy products and free-range eggs. From creamy milk and yogurt to artisanal cheeses.",
    image: "/dairy-and-eggs.png"
  },
  {
    id: 3,
    title: "Meat & Seafood",
    description:
      "High-quality, responsibly sourced meat and seafood. Choose from fresh cuts, marinated options, and more.",
    image: "/meat-and-seafood.png"
  },
];

const Category = () => {
  const renderCards = categories.map((card) => (
    <div className="flex-1 basic-[300px]" key={card.id}>
      {/* card image */}

      <div className="w-full min-h-[30vh] relative -mb-10">
        <img src={card.image} className="absolute bottom-0" />
      </div>

      {/* card content */}

      <div className="bg-zinc-200 pt-17 p-8 rounded-xl">
        <h3 className="text-zink-800 text-3xl font-bold">{card.title}</h3>
        <p className="text-zinc-600 mt-3 mb-9">{card.description}</p>
        <Button content="See All"/>
      </div>
    </div>
  ));

  return (
    <section>
      <div className="py-20 max-w-[1400px] mx-auto px-10">
        <PrebuildHeading highlight="Shop" heading="by Category" />
        <div className="flex gap-10 flex-wrap md:flex-row flex-col md:mt-15">
          {renderCards}
        </div>
      </div>
    </section>
  );
};

export default Category;
