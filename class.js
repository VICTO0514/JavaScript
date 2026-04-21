// ===== Class version =====
class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  display() {
    console.log("Class:", this.name, this.age);
  }
}

// create objects using class
let u1 = new User("tom", 23);
let u2 = new User("john", 25);

// call method
u1.display();
u2.display();


// ===== Constructor function version =====
function UserFn(name, age) {
  this.name = name;
  this.age = age;

  this.display = function () {
    console.log(this.name + " " + this.age);
  };
}

// create objects
let u3 = new UserFn("Tom", 23);
let u4 = new UserFn("john", 25);

// use objects
u3.display(); // Tom 23
u4.display(); // john 25
