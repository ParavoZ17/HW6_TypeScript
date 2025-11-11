// 11111111111111111111111111111111111111111111111111111
// abstract class Animal {
//   abstract makeSound():void
// }


// class Dog extends Animal {
//   constructor(){
//     super()
//   }

//   makeSound():void{
//     console.log("Dog Bark")
//   }
// }

// class Cat extends Animal {
//   constructor(){
//     super()
//   }

//   makeSound():void{
//     console.log("Cat Meow")
//   }
// }


// const animals: Animal[] = [new Dog(), new Cat()];

// animals.forEach(animal => animal.makeSound());
// 222222222222222222222222222222222222222222222222222222222222222

// abstract class Shape {
// abstract name: string;
// abstract calculateArea(): number;
// }

// abstract class ColoredShape extends Shape {
//   abstract color: string;
// }

// class ColoredCircle extends ColoredShape {
//   radius: number;
//   color: string;
//   name: string = "Circle";

//   constructor(radius: number, color: string,) {
//     super();
//     this.radius = radius;
//     this.color = color;
//   }

//   calculateArea(): number {
//     return Math.PI * this.radius ** 2;
//   }
// }

 
// class ColoredRectangle extends ColoredShape {
//   name :string ="Rectangle";
//   width: number;
//   height: number;
//   color:string;
  

//   constructor(width: number, height: number, color: string) {
//     super();
//     this.width = width;
//     this.height = height;
//     this.color = color;
//   }

//   calculateArea(): number {
//     return this.width * this.height;
//   }
// }


// const circle = new ColoredCircle(20,"blue")
// const rectangle = new ColoredRectangle (20,20,"red")
// console.log (`Name -${circle.name},  area - ${Math.floor(circle.calculateArea())}, color - ${circle.color}`)
// console.log (`Name -${rectangle.name},  area - ${Math.floor(rectangle.calculateArea())}, color - ${rectangle.color}`)

// 3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333

// abstract class Appliance {

// abstract turnOn(): void;
// abstract turnOff(): void;

// }

// class WashingMachine extends Appliance {
//   turnOff(): void {
//       console.log(" WashingMachine is Off")
//   }
//   turnOn(): void {
//       console.log(" WashingMachine is On")
//   }
// }
// class Refrigerator extends Appliance {
//   turnOff(): void {
//       console.log(" Refrigerator is Off")
//   }
//   turnOn(): void {
//       console.log(" Refrigerator is On")
//   }
// }

// const appliances:Appliance[] =[
//   new WashingMachine(),
//   new Refrigerator()
// ]

// for (const device of appliances) {
//   device.turnOn();
//   device.turnOff();
// }

// 444444444444444444444444444444444444444444444444444444444444444


// abstract class Account {
//   protected balance: number;

//   constructor(balance: number) {
//     this.balance = balance;
//   }

//   abstract deposit(amount: number): void;
//   abstract withdraw(amount: number): void;
// }

// class SavingsAccount extends Account {
//   private interestRate: number;

//   constructor(balance: number, interestRate: number) {
//     super(balance);
//     this.interestRate = interestRate;
//   }

//   deposit(amount: number): void {
//     this.balance += amount;
//   }

//   withdraw(amount: number): void {
//     if (amount <= this.balance) {
//       this.balance -= amount;
//     } else {
//       console.log('Недостаточно средств');
//     }
//   }

//   addInterest(): void {
//     this.balance += this.balance * this.interestRate;
//   }
// }

// class CheckingAccount extends Account {
//   private fee: number;

//   constructor(balance: number, fee: number) {
//     super(balance);
//     this.fee = fee;
//   }

//   deposit(amount: number): void {
//     this.balance += amount;
//   }

//   withdraw(amount: number): void {
//     const total = amount + this.fee;
//     if (total <= this.balance) {
//       this.balance -= total;
//     } else {
//       console.log('Недостаточно средств');
//     }
//   }
// }


// const savings = new SavingsAccount(1000, 0.05);
// savings.deposit(500);
// savings.addInterest();
// savings.withdraw(200);
// console.log('Баланс  счёта:', savings);

// const checking = new CheckingAccount(1000, 5);
// checking.deposit(300);
// checking.withdraw(200);
// console.log('Баланс  счёта:', checking);

// 5555555555555555555555555555555555555555555555555555555555555

abstract class Media {
  abstract play(): void;
}

class Audio extends Media {
  play(): void {
    console.log("Playing audio");
  }
}

class Video extends Media {
  play(): void {
    console.log("Playing video");
  }
}


const mediaFiles: Media[] = [new Audio(), new Video()];


for (const file of mediaFiles) {
  file.play();
}