// forEach2
//@def: thực thi hàm callback cho từng phần tử của mảng, dùng để duyệt qua từng phần tử của mảng.
//@return: không (chỉ dùng để lặp)
Array.prototype.forEach2 = function (callback, thisArg) {
    const length = this.length;
    for (let i = 0; i < length; i++) {
        if (i in this) {
            callback.call(thisArg, this[i], i, this);
        }
    }
};
console.log("\n---------------- Test Case forEach2 ----------------\n");
const colors = ["Red", "Green", "Blue"];
colors.forEach2((color, index) => {
    console.log(`${index}: ${color}`);
})

console.log("\n---------------- TH số lượng phần tử mảng thay đổi ----------------\n");
colors.forEach2((color, index) => {
    colors.push("Rose");
    console.log(`${index}: ${color}`);
    console.log(colors);
})

console.log("\n----------------TH bỏ qua phần tử empty ----------------\n");
colors.forEach2((color, index) => {
    delete colors[1];
    console.log(`${index}: ${color}`);
    console.log(colors);
})

// find2
Array.prototype.find2 = function (callback, thisArg) {
    const length = this.length;
    for (let i = 0; i < length; i++) {
        const result = callback.call(thisArg, this[i], i, this);
        if (result) return this[i];
    }
};
console.log("\n---------------- Test Case find2 ----------------\n");
const users = [
  {
    name: "John",
    age: 20,
  },
  {
    name: "Tony",
    age: 18,
  },
  {
    name: "Vincent",
    age: 26,
  },
  {
    name: "Michel",
    age: 22,
  },
];
const findUser = users.find((user) => user.age > 20);
console.log(findUser);

// findIndex2
Array.prototype.findIndex2 = function (callback, thisArg) {
    const length = this.length;
    for (let i = 0; i < length; i++) {
        const result = callback.call(thisArg, this[i], i, this);
        if (result) return i;
    }
    return -1;
};
console.log("\n---------------- Test Case findIndex2 ----------------\n");
const findIndex = users.findIndex((user) => user.age > 20);
console.log(findIndex);

// every2
Array.prototype.every2 = function (callback, thisArg) {
    const length = this.length;
    for (let i = 0; i < length; i++) {
        if (i in this) {
            if (!callback.call(thisArg, this[i], i, this)) return false;
        }
    }
    return true;
};
console.log("\n---------------- Test Case every2 ----------------\n");
const isAdult = users.every2((user) => user.age >= 18);
console.log(isAdult);

// some2
Array.prototype.some2 = function (callback, thisArg) {
    const length = this.length;
    for (let i = 0; i < length; i++) {
        if (i in this) {
            if (callback.call(thisArg, this[i], i, this)) return true;
        }
    }
    return false;
};
console.log("\n---------------- Test Case some2 ----------------\n");
const numbers = [7, 3, 1, 5];
const hasEven = numbers.some2((number) => {
    return (number % 2) === 0;
})
console.log(hasEven);

// filter2
//@def: lọc các phần tử trong mảng dựa vào điều kiện được xác định bởi hàm callback
//@return: mảng mới chứa các phần tử thỏa mãn điều kiện
Array.prototype.filter2 = function (callback, thisArg) {
    const length = this.length;
    let result = [];

    for (let i = 0; i < length; i++) {
        if (i in this) {
            if (callback.call(thisArg, this[i], i, this)) {
                result.push(this[i]);
            }
        }
    }
    return result;
};
console.log("\n---------------- Test Case filter2 ----------------\n");
const products = [
    {
        "name": "Iphone 14 Pro Max",
        "price": 920,
        "stock": 100
    },
    {
        "name": "HP Pavillon 16.5inch i7",
        "price": 800,
        "stock": 79
    },
    {
        "name": "Table IKEA white",
        "price": 109,
        "stock": 45
    },
    {
        "name": "Monitor Samsung 16inch FULL HD",
        "price": 99,
        "stock": 56
    }
]
const lessQuantity = products.filter((product) => {
    return product.stock < 50;
})
console.log(lessQuantity);

// map2
//@def: tạo ra hàm mới cùng độ dài với mảng gốc, áp dụng hàm callback cho từng phần tử của mảng gốc (ánh xạ)
// không thay đổi mảng gốc
// thường được dùng để biến đổi dữ liệu
//@return: mảng mới cùng độ dài với mảng gốc sau khi đã áp dụng hàm callback cho từng phần tử ở mảng gốc
Array.prototype.map2 = function (callback, thisArg) {
    const length = this.length;
    let result = new Array(length);

    for (let i = 0; i < length; i++) {
        if (i in this) {
            result[i] = callback.call(thisArg, this[i], i, this);
        }
    }
    return result;
};
console.log("\n---------------- Test Case map2 ----------------\n");
const doubled =numbers.map((number) => {
    return number * 2
})
console.log(doubled);

// reduce2
Array.prototype.reduce2 = function (callback, initValue) {
    const length = this.length;
    let hasInit = arguments.length > 1;
    let accumulator = initValue;

    for (let i = 0; i < length; i++) {
        if (!(i in this)) continue;

        if (hasInit) {
            accumulator = callback(accumulator, this[i], i, this);
        } else {
            accumulator = this[i];
            hasInit = true;
        }
    }

    if (!hasInit) {
        throw new Error('Reduce of empty array with no initial value');
    }

    return accumulator;
};
console.log("\n---------------- Test Case reduce2 ----------------\n");
const testSum = numbers.reduce((acc, number) => {
    acc += number;
    return acc;
})
console.log(testSum);