export function getRestaurantImage(restaurantName: string, cuisine: string): string {
  // Generate restaurant images based on cuisine type
  const cuisineType = cuisine.toLowerCase()

  if (cuisineType.includes("italian") || cuisineType.includes("pizza")) {
    return `/restaurant-italian.jpg?query=cozy italian restaurant interior with warm lighting and rustic decor`
  } else if (cuisineType.includes("chinese") || cuisineType.includes("asian")) {
    return `/restaurant-chinese.jpg?query=elegant chinese restaurant with traditional red and gold decor`
  } else if (cuisineType.includes("indian")) {
    return `/restaurant-indian.jpg?query=vibrant indian restaurant with colorful decor and warm atmosphere`
  } else if (cuisineType.includes("mexican")) {
    return `/restaurant-mexican.jpg?query=lively mexican restaurant with colorful tiles and festive atmosphere`
  } else if (cuisineType.includes("french")) {
    return `/restaurant-french.jpg?query=elegant french bistro with classic parisian atmosphere`
  } else if (cuisineType.includes("japanese") || cuisineType.includes("sushi")) {
    return `/restaurant-japanese.jpg?query=modern japanese restaurant with minimalist zen design`
  } else if (cuisineType.includes("american") || cuisineType.includes("burger")) {
    return `/restaurant-american.jpg?query=modern american diner with comfortable seating and warm lighting`
  } else if (cuisineType.includes("thai")) {
    return `/restaurant-thai.jpg?query=authentic thai restaurant with traditional wooden decor`
  } else if (cuisineType.includes("mediterranean") || cuisineType.includes("greek")) {
    return `/restaurant-mediterranean.jpg?query=bright mediterranean restaurant with blue and white coastal decor`
  } else {
    return `/restaurant-generic.jpg?query=modern restaurant interior with elegant dining atmosphere`
  }
}

export function getMenuItemImage(itemName: string, category: string): string {
  const name = itemName.toLowerCase()
  const cat = category.toLowerCase()

  // Pizza items
  if (name.includes("pizza") || name.includes("margherita") || name.includes("pepperoni")) {
    return `/food-pizza.jpg?query=delicious ${itemName} pizza with fresh toppings on wooden board`
  }

  // Pasta items
  if (name.includes("pasta") || name.includes("spaghetti") || name.includes("lasagna") || name.includes("ravioli")) {
    return `/food-pasta.jpg?query=appetizing ${itemName} pasta dish with fresh herbs and sauce`
  }

  // Burger items
  if (name.includes("burger") || name.includes("sandwich")) {
    return `/food-burger.jpg?query=gourmet ${itemName} burger with fresh ingredients and crispy fries`
  }

  // Sushi items
  if (name.includes("sushi") || name.includes("roll") || name.includes("sashimi") || name.includes("maki")) {
    return `/food-sushi.jpg?query=fresh ${itemName} sushi beautifully plated with wasabi and ginger`
  }

  // Indian items
  if (name.includes("curry") || name.includes("biryani") || name.includes("tandoori") || name.includes("masala")) {
    return `/food-indian.jpg?query=aromatic ${itemName} indian dish with rice and colorful spices`
  }

  // Chinese items
  if (
    name.includes("fried rice") ||
    name.includes("noodles") ||
    name.includes("dumpling") ||
    name.includes("sweet and sour")
  ) {
    return `/food-chinese.jpg?query=delicious ${itemName} chinese dish with vegetables and sauce`
  }

  // Mexican items
  if (name.includes("taco") || name.includes("burrito") || name.includes("quesadilla") || name.includes("enchilada")) {
    return `/food-mexican.jpg?query=colorful ${itemName} mexican dish with fresh cilantro and lime`
  }

  // Desserts
  if (cat.includes("dessert") || name.includes("cake") || name.includes("ice cream") || name.includes("chocolate")) {
    return `/food-dessert.jpg?query=decadent ${itemName} dessert beautifully presented with garnish`
  }

  // Drinks
  if (cat.includes("drink") || cat.includes("beverage") || name.includes("coffee") || name.includes("tea")) {
    return `/food-drink.jpg?query=refreshing ${itemName} drink in elegant glassware`
  }

  // Salads
  if (name.includes("salad") || cat.includes("salad")) {
    return `/food-salad.jpg?query=fresh ${itemName} salad with colorful vegetables and dressing`
  }

  // Soups
  if (name.includes("soup") || cat.includes("soup")) {
    return `/food-soup.jpg?query=hearty ${itemName} soup in elegant bowl with fresh herbs`
  }

  // Generic food
  return `/food-generic.jpg?query=delicious ${itemName} dish beautifully plated and garnished`
}
