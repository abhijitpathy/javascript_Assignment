
// 1. What Are Enhanced Object Literals?

{
  // Q1
  const title = "Atomic Habits";
  const author = "James Clear";
  const price = 499;
  const pages = 320;
  const book = { title, author, price, pages };
  console.log("1.Q1:", book);

  // Q2
  function createEmployee(name, age, department, salary) {
    return { name, age, department, salary };
  }
  console.log("1.Q2:", createEmployee("Riya", 28, "Engineering", 75000));

  // Q3
  function createProduct(name, price, category, rating) {
    return {
      name,
      price,
      category,
      [`${category}_rating`]: rating,
      getDiscountPrice(discountPercent) {
        return this.price - (this.price * discountPercent) / 100;
      },
    };
  }
  const laptop = createProduct("Laptop", 60000, "Electronics", 4.6);
  console.log("1.Q3:", laptop, "Discounted:", laptop.getDiscountPrice(10));
}


// 2. Property Shorthand

{
  // Q1
  const name = "Aarav";
  const age = 20;
  const city = "Ahmedabad";
  const student = { name, age, city };
  console.log("2.Q1:", student);

  // Q2
  function createMobile(brand, model, price) {
    return { brand, model, price };
  }
  console.log("2.Q2:", createMobile("Samsung", "Galaxy S24", 79999));

  // Q3
  function createEmployee(name, age, salary, department) {
    const isPermanent = true;
    const joiningYear = new Date().getFullYear();
    const annualSalary = salary * 12;
    return { name, age, salary, department, isPermanent, joiningYear, annualSalary };
  }
  console.log("2.Q3:", createEmployee("Meera", 26, 50000, "Marketing"));
}


// 3. Method Shorthand

{
  // Q1
  const calculator = {
    a: 15,
    b: 25,
    add() {
      console.log("3.Q1 Sum:", this.a + this.b);
    },
  };
  calculator.add();

  // Q2
  const student = {
    name: "Kiran",
    age: 19,
    marks: 78,
    showDetails() {
      console.log(`3.Q2: Name: ${this.name}, Age: ${this.age}, Marks: ${this.marks}`);
    },
    checkResult() {
      console.log("3.Q2 Result:", this.marks >= 40 ? "Pass" : "Fail");
    },
  };
  student.showDetails();
  student.checkResult();

  // Q3
  const bankAccount = {
    accountHolder: "Dev Patel",
    balance: 10000,
    accountNumber: "ACC1001",
    deposit(amount) {
      this.balance += amount;
      console.log(`Deposited ${amount}. New balance: ${this.balance}`);
    },
    withdraw(amount) {
      if (amount <= this.balance) {
        this.balance -= amount;
        console.log(`Withdrew ${amount}. Remaining balance: ${this.balance}`);
      } else {
        console.log("Insufficient balance.");
      }
    },
    checkBalance() {
      console.log(`Current balance for ${this.accountHolder}: ${this.balance}`);
    },
    transfer(amount, anotherAccount) {
      if (amount <= this.balance) {
        this.balance -= amount;
        anotherAccount.balance += amount;
        console.log(`Transferred ${amount} to ${anotherAccount.accountHolder}. Your balance: ${this.balance}`);
      } else {
        console.log("Insufficient balance for transfer.");
      }
    },
  };

  const anotherAccount = { accountHolder: "Neha Shah", balance: 5000, accountNumber: "ACC1002" };
  bankAccount.deposit(2000);
  bankAccount.withdraw(3000);
  bankAccount.transfer(4000, anotherAccount);
  bankAccount.checkBalance();
}


// 4. Computed Property Names

{
  // Q1
  const key = "marks";
  const result = { [key]: 95 };
  console.log("4.Q1:", result);

  // Q2
  const subject1 = "Maths";
  const subject2 = "Science";
  const subject3 = "English";
  const studentMarks = {
    [subject1]: 90,
    [subject2]: 85,
    [subject3]: 92,
  };
  console.log("4.Q2:", studentMarks);

  // Q3
  function createReport(studentName, year, marks) {
    return {
      name: studentName,
      year,
      [`marks_${year}`]: marks,
      [`result_${year}`]: marks >= 40 ? "Pass" : "Fail",
    };
  }
  console.log("4.Q3:", createReport("Arjun", 2025, 85));
}


// 5. Combining All Three Features

{
  // Q1
  const name = "Priya";
  const age = 21;
  const subject = "Maths";
  const student = {
    name,
    age,
    [subject]: 94,
    showDetails() {
      console.log(`5.Q1: Name: ${this.name}, Age: ${this.age}, ${subject}: ${this[subject]}`);
    },
  };
  student.showDetails();

  // Q2
  const productName = "Wireless Mouse";
  const price = 1200;
  const quantity = 3;
  const warehouseLocation = "Mumbai_Warehouse";
  const product = {
    name: productName,
    price,
    quantity,
    [warehouseLocation]: 150,
    calculateTotal() {
      return this.price * this.quantity;
    },
  };
  console.log("5.Q2:", product, "Total:", product.calculateTotal());

  // Q3
  function createEmployee(name, age, department, salary, joiningYear) {
    const experience = new Date().getFullYear() - joiningYear;
    return {
      name,
      age,
      department,
      salary,
      joiningYear,
      [`experience_${joiningYear}`]: experience,
      showDetails() {
        console.log(
          `5.Q3: ${this.name} (${this.age}) | Dept: ${this.department} | Salary: ${this.salary} | Joined: ${this.joiningYear} | Exp: ${this[`experience_${this.joiningYear}`]} yrs`
        );
      },
      calculateBonus() {
        return this.salary * 12 * 0.1;
      },
    };
  }
  const emp = createEmployee("Rohan", 30, "IT", 60000, 2021);
  emp.showDetails();
  console.log("5.Q3 Bonus:", emp.calculateBonus());
}

// 6. Practical Use Cases

{
  // Q1
  function getStudent() {
    const name = "Sneha";
    const age = 20;
    const branch = "Computer Science";
    return { name, age, branch };
  }
  console.log("6.Q1:", getStudent());

  // Q2
  function createFormData(fieldName, value) {
    return { [fieldName]: value };
  }
  console.log("6.Q2:", createFormData("email", "student@gmail.com"));

  // Q3
  function sendResponse(statusCode, data, message) {
    return {
      statusCode,
      data,
      message,
      timestamp: Date.now(),
      [`http_${statusCode}`]: statusCode < 400,
    };
  }
  console.log("6.Q3 (200):", sendResponse(200, { id: 1, user: "Arjun" }, "Request successful"));
  console.log("6.Q3 (404):", sendResponse(404, null, "Resource not found"));
}