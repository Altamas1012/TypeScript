//  class chai {
//     flavour : string;
//     // price: number;
//     // constructor(falavour: string, price : number){
//     //     this.flavour =falavour
//     //     this.price = price
//     // }
//     // this =  : Referce to the new object
//     constructor(flavour:string){
//         this.flavour = flavour
//         console.log(this)
//     }
//  }
//  const masalachai = new chai("ginger")
//  masalachai.flavour = "masala"
// // public, private, protected
// class Chai {
//     public flavour: string = "masala"
//     private ingrediant = "sugar"
//     reveal(){
//         return this.ingrediant //ok
//     }
// }
// class Shop {
//     protected shopname = "chai Wallah"
// }
// class branch extends Shop{
//     getname(){
//         return this.shopname //ok 
//     }
// }
// getters, setters
class student {
    _name = "Altamas";
    /// gette
    get name() {
        return this._name;
    }
    // setter
    set name(newName) {
        this._name = newName;
    }
}
let s1 = new student();
console.log(s1.name); //Altamas
s1.name = "bhai";
console.log(s1.name); // bhai
// real wolrd problem
class BankAccount {
    _balence = 1000;
    get balence() {
        return this._balence;
    }
    set balence(amount) {
        if (amount >= 0) {
            this._balence = amount;
        }
        else {
            console.log("Invalid amounts");
        }
    }
}
let account = new BankAccount();
account.balence = 5000;
console.log(account.balence); //
class Ekchai {
    flavour;
    static shopeName = "chaiaourbiscite";
    constructor(flavour) {
        this.flavour = flavour;
    }
}
console.log(Ekchai.shopeName);
class Drink {
}
class mychai extends Drink {
    make() {
        console.log("my chai hai");
    }
}
/// inheritance ki jagah pe ye use kar sakte hai 
class chaiHeater {
    heat() { }
}
class chaimaker {
    heater;
    constructor(heater) {
        this.heater = heater;
    }
    make() {
        this.heater.heat;
    }
}
export {};
//# sourceMappingURL=oop.js.map