import {NutritionInfo} from './nutrition-info';

export interface Fruit {
  genus: string;
  name: string;
  id: number;
  family: string;
  order: string;
  nutritions: NutritionInfo;
}

// in hindsight this is a really shitty way of doing this but i don't know typescript well en-
// ough to know the right way of accessing nested properties in a struct
/**
 * gets first-level properties directly and unwraps nutritions to get properties that are inside of that
 * @param fruit the fruit to gather information about
 * @param property the information we want abt the fruit
 */
export function getFruitProperty(fruit: Fruit, property: string): any {
    switch (property) {
        case 'calories':
            return fruit.nutritions.calories;
        case 'carbohydrates':
            return fruit.nutritions.carbohydrates;
        case 'fat':
            return fruit.nutritions.fat;
        case 'protein':
            return fruit.nutritions.protein;
        case 'sugar':
            return fruit.nutritions.sugar;
        default:
            return fruit[property];
    }
}

