import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // 👈 Add this

@Component({
  selector: 'app-recipes',
  standalone: true,
  imports: [CommonModule, RouterModule], // 👈 Include it here
  templateUrl: './recipes.html',
  styleUrls: ['./recipes.css']
})
export class RecipesComponent {
  recipes = [
    { name: "Espresso", price: "$3.00", details: "Strong and bold shot" },
    { name: "Latte", price: "$3.50", details: "Smooth milk over espresso" },
    { name: "Cappuccino", price: "$3.50", details: "Foamy, light and classic" },
    { name: "Americano", price: "$2.80", details: "Hot water meets espresso" },
    { name: "Flat White", price: "$3.70", details: "Velvety microfoam" },
    { name: "Mocha", price: "$4.00", details: "Chocolate meets coffee" },
    { name: "Macchiato", price: "$3.20", details: "Bold with a foam kiss" },
    { name: "Cold Brew", price: "$3.60", details: "Steeped slow and cold" },
    { name: "Iced Latte", price: "$3.80", details: "Milk over ice and espresso" },
    { name: "Affogato", price: "$4.50", details: "Espresso over ice cream" },
    { name: "Masala Chai", price: "$2.70", details: "Spiced Indian tea" },
    { name: "Matcha Latte", price: "$3.90", details: "Green tea with milk" },
    { name: "Black Tea", price: "$2.50", details: "Classic and bold" },
    { name: "Green Tea", price: "$2.60", details: "Light and refreshing" },
    { name: "Herbal Infusion", price: "$2.80", details: "Caffeine-free blends" },
    { name: "Oolong Tea", price: "$3.00", details: "Complex and earthy" },
    { name: "English Breakfast", price: "$2.90", details: "Strong morning blend" },
    { name: "Earl Grey", price: "$3.00", details: "Citrus-flavored tea" },
    { name: "Choco Muffin", price: "$2.20", details: "Rich cocoa hit" },
    { name: "Blueberry Scone", price: "$2.50", details: "Tangy and crumbly" },
    { name: "Croissant", price: "$2.80", details: "Buttery perfection" },
    { name: "Cinnamon Roll", price: "$3.00", details: "Swirled sweetness" },
    { name: "Vanilla Cupcake", price: "$2.50", details: "Soft and fluffy" },
    { name: "Strawberry Tart", price: "$3.20", details: "Fruity delight" },
    { name: "Chocolate Cake", price: "$4.00", details: "Decadent and moist" },
    { name: "Red Velvet Cake", price: "$4.50", details: "Bold flavor" },
    { name: "Kunafa", price: "$4.80", details: "Middle Eastern dessert with cream" },
    { name: "Waffle", price: "$3.80", details: "Golden and crispy" },
    { name: "Pancake Stack", price: "$3.60", details: "Syrup-drizzled layers" },
    { name: "Banana Bread", price: "$2.90", details: "Nutty and comforting" },
    { name: "Tiramisu", price: "$4.70", details: "Coffee soaked layers" },
    { name: "Cheesecake", price: "$4.50", details: "Creamy and dense" },
    { name: "Lemon Pie", price: "$3.70", details: "Tangy citrus hit" },
    { name: "Raspberry Danish", price: "$2.90", details: "Sweet fruit fold" },
    { name: "Butter Cookie", price: "$1.80", details: "Simple and classic" },
    { name: "Macaron", price: "$2.20", details: "French crispy shells" },
    { name: "Chocolate Chip Cookie", price: "$2.00", details: "Chewy chocolate bites" },
    { name: "Mint Tea", price: "$2.60", details: "Fresh and cooling" },
    { name: "Turmeric Latte", price: "$3.50", details: "Golden spice blend" },
    { name: "Iced Tea", price: "$2.80", details: "Cool and refreshing" }
  ];
}
