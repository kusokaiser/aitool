---
inclusion: always
---

# UTS 与 TypeScript 语法差异规则指南

适用于 AI 编程工具（如 Cursor）的参考规则

---

## 概述

UTS 是 uni-app x 的跨端开发语言，需要编译为原生语言（Kotlin/Swift），因此比 TypeScript 更严格。本规则指南帮助 AI 工具正确识别和转换 TS 代码到 UTS。

### 核心原则
1. **强类型要求**：UTS 是完全的静态类型语言，所有类型在编译时必须已知
2. **名义类型系统**：采用名义类型（nominal typing）而非结构化类型（structural typing）
3. **跨平台一致性**：代码需同时支持 Android（Kotlin）和 iOS（Swift）平台

---

## 一、核心语言特性规则

### 1. 不支持 undefined
- **规则**：所有变量必须赋值初始化后才能使用
- **替代方案**：使用 `null` 表示空值
- **示例**：
  ```typescript
  // ❌ 错误写法
  let value: string | undefined;
  
  // ✅ 正确写法
  let value: string | null = null;
  ```

### 2. 条件语句必须使用布尔类型
- **规则**：if/while/for 等条件语句必须使用布尔表达式
- **禁止**：隐式类型转换、truthy/falsy 值
- **示例**：
  ```typescript
  // ❌ 错误
  if (1) { }
  while ("") { }
  
  // ✅ 正确
  if (x > 0) { }
  while (isValid) { }
  ```

### 3. 对象字面量默认为 UTSJSONObject 类型
- **规则**：未明确类型的对象字面量推导为 `UTSJSONObject`
- **影响**：不能直接使用点运算符访问属性
- **最佳实践**：使用 `type` 定义具体类型
  ```typescript
  // 推荐使用 type
  type Person = { name: string; age: number };
  const person: Person = { name: "John", age: 30 };
  ```

### 4. 对象字面量仅支持 type 定义
- **规则**：对象字面量赋值只能给 `type` 定义的类型
- **禁止**：赋值给 `interface` 定义的类型
- **示例**：
  ```typescript
  type Person = { name: string; age: number };
  // ✅ 正确
  const person: Person = { name: "John", age: 30 };
  
  // ❌ 错误
  interface Person2 { name: string; age: number; }
  const person2: Person2 = { name: "John", age: 30 };
  ```

### 5. 不支持变量和函数提升（Hoisting）
- **规则**：必须先声明后使用
- **影响**：不能访问未声明的变量或函数
- **示例**：
  ```typescript
  // ❌ 错误
  console.log(x); // 使用未声明的变量
  let x = 5;
  
  // ✅ 正确
  let x = 5;
  console.log(x);
  ```

### 6. 使用 let 而非 var
- **规则**：优先使用 `let` 或 `const`
- **原因**：`var` 在不同平台行为不一致

---

## 二、类型系统规则

### 1. 对象字面量不能用于类型声明
- **规则**：类型声明必须使用 `type`、`class` 或 `interface`
- **示例**：
  ```typescript
  // ❌ 错误
  let o: { x: number; y: number } = { x: 2, y: 3 };
  
  // ✅ 正确
  type O = { x: number; y: number };
  let o: O = { x: 2, y: 3 };
  ```

### 2. type 定义对象类型时不支持嵌套对象字面量
- **规则**：需要提取嵌套对象定义独立的 type
- **示例**：
  ```typescript
  // ❌ 错误
  type News = {
    id: number;
    author: { id: number; name: string; };
  };
  
  // ✅ 正确
  type Author = { id: number; name: string; };
  type News = {
    id: number;
    author: Author;
  };
  ```

### 3. 使用具体类型而非 unknown
- **规则**：不能声明类型为 `unknown`
- **例外**：仅在泛型中可以使用
- **替代方案**：使用 `any` 或具体类型

### 4. 不支持条件类型
- **规则**：不能使用条件类型别名
- **示例**：
  ```typescript
  // ❌ 错误
  type X<T> = T extends number ? T : never;
  
  // ✅ 正确：使用显式约束
  type X<T extends number> = T;
  ```

### 5. 不支持映射类型
- **规则**：不能使用映射类型语法
- **替代方案**：手动定义类型或使用类
- **示例**：
  ```typescript
  // ❌ 错误
  type OptionsFlags<Type> = {
    [Property in keyof Type]: boolean;
  };
  
  // ✅ 正确：手动定义
  class CFlags {
    n: boolean = false;
    s: boolean = false;
  }
  ```

### 6. 不支持 Utility Types
- **规则**：不能使用 Partial、Readonly、Pick、Omit 等
- **替代方案**：手动定义等效类型
- **示例**：
  ```typescript
  // ❌ 错误
  type UserUpdate = Partial<User>;
  
  // ✅ 正确：手动定义
  type UserUpdate = {
    id?: number;
    name?: string;
    email?: string;
  };
  ```

### 7. 不支持 as const 断言
- **规则**：不能使用 `as const`
- **替代方案**：显式声明类型
- **示例**：
  ```typescript
  // ❌ 错误
  let x = "hello" as const;
  
  // ✅ 正确
  let x: string = "hello";
  ```

### 8. 不支持确定赋值断言
- **规则**：不能使用 `let v!: T`
- **替代方案**：声明时同时赋值
- **示例**：
  ```typescript
  // ❌ 错误
  let x!: number;
  x = 10;
  
  // ✅ 正确
  let x: number = 10;
  ```

### 9. 类型别名不能出现在局部作用域
- **规则**：`type` 定义必须在顶层作用域
- **示例**：
  ```typescript
  // ❌ 错误
  function test() {
    type MyError = Error;
  }
  
  // ✅ 正确
  type MyError = Error;
  function test() { }
  ```

---

## 三、类和对象规则

### 1. 不支持以 # 开头的私有字段
- **规则**：使用 `private` 关键字替代
- **示例**：
  ```typescript
  // ❌ 错误
  class C {
    #foo: number = 42;
  }
  
  // ✅ 正确
  class C {
    private foo: number = 42;
  }
  ```

### 2. class 不支持通过索引访问字段
- **规则**：只能访问已声明的字段，不支持动态访问
- **禁止**：索引下标访问（obj[field]）
- **示例**：
  ```typescript
  class Point {
    x: string = "";
    y: string = "";
  }
  const p = new Point();
  
  // ✅ 正确
  console.log(p.x);
  
  // ❌ 错误
  console.log(p["x"]);
  ```

### 3. 不支持静态块
- **规则**：类中不能使用静态初始化块
- **替代方案**：使用静态方法
- **示例**：
  ```typescript
  class MyClass {
    static data: Map<string, string> = MyClass.initData();
    
    private static initData(): Map<string, string> {
      const map = new Map<string, string>();
      map.set("key1", "value1");
      return map;
    }
  }
  ```

### 4. class 不能被用作对象
- **规则**：class 声明的是类型，不是值
- **禁止**：将 class 赋值给变量或作为对象使用
- **示例**：
  ```typescript
  class Person { }
  
  // ❌ 错误
  let PersonClass = Person;
  
  // ✅ 正确：使用工厂函数
  function createPerson(): Person {
    return new Person();
  }
  ```

### 5. 类继承时必须显式声明构造器
- **规则**：继承类时必须显式调用父类构造器
- **示例**：
  ```typescript
  class Parent {
    name: string = "";
  }
  
  class Child extends Parent {
    // 必须显式声明构造器
    constructor() {
      super();
    }
  }
  ```

### 6. 类不允许 implements
- **规则**：只能接口被 implements
- **示例**：
  ```typescript
  // ❌ 错误
  class C { }
  class C1 implements C { }
  
  // ✅ 正确
  interface C { }
  class C1 implements C { }
  ```

### 7. 接口不能继承类
- **规则**：接口只能继承接口
- **示例**：
  ```typescript
  class Control {
    state: number = 0;
  }
  
  // ❌ 错误
  interface SelectableControl extends Control { }
  
  // ✅ 正确
  interface Control { state: number; }
  interface SelectableControl extends Control { }
  ```

### 8. 接口不能出现在局部作用域
- **规则**：接口定义必须在顶层作用域
- **示例**：
  ```typescript
  // ❌ 错误
  function test() {
    interface Test { }
  }
  
  // ✅ 正确
  interface Test { }
  function test() { }
  ```

### 9. 不支持修改对象的方法
- **规则**：不能在运行时修改对象方法
- **替代方案**：使用继承或封装函数
- **示例**：
  ```typescript
  class C {
    foo() {
      console.log("foo");
    }
  }
  
  // ✅ 正确：使用继承
  class Derived extends C {
    override foo() {
      console.log("Extra");
      super.foo();
    }
  }
  ```

### 10. type、class 或 interface 的属性方法不支持定义泛型信息
- **规则**：属性类型为方法时，不能在方法上定义泛型
- **替代方案**：将泛型提升到类型级别或使用方法
- **示例**：
  ```typescript
  // ✅ 方案1：指定具体类型
  type ApiService = {
    request(url: string): Promise<any>;
  };
  
  // ✅ 方案2：提升到类型级别
  type ApiService<T> = {
    request(url: string): Promise<T>;
  };
  
  // ✅ 方案3：定义为方法
  interface DataHandler {
    process<T>(data: T): T;
  }
  ```

### 11. 类不能作为值使用
- **规则**：不能将类实例赋值给需要对象类型的属性
- **示例**：
  ```typescript
  type Msg = { obj: any | null };
  class Abc { }
  
  // ❌ 错误
  let test: Msg = { obj: Abc };
  
  // ✅ 正确
  let test: Msg = { obj: new Abc() };
  ```

### 12. Enum 成员初始化器仅支持数字或字符串
- **规则**：enum 成员初始化必须是常量表达式
- **示例**：
  ```typescript
  // ❌ 错误
  enum Test {
    A = 3 * 2
  }
  
  // ✅ 正确
  enum Test {
    A = 6
  }
  ```

### 13. Enum 声明必须是顶级声明
- **规则**：enum 不能在函数内部声明
- **示例**：
  ```typescript
  // ❌ 错误
  function test() {
    enum Test { }
  }
  
  // ✅ 正确
  enum Test { }
  function test() { }
  ```

---

## 四、函数规则

### 1. 使用 class 而非具有 call signature 的类型
- **规则**：对象类型不能包含 call signature
- **替代方案**：使用类实现 `invoke` 方法
- **示例**：
  ```typescript
  // ❌ 错误
  type DescribableFunction = {
    description: string;
    (someArg: string): string;
  };
  
  // ✅ 正确
  class DescribableFunction {
    description: string;
    public invoke(someArg: string): string {
      return someArg;
    }
    constructor() {
      this.description = "desc";
    }
  }
  ```

### 2. 使用 class 而非具有构造签名的类型
- **规则**：对象类型不能包含构造签名
- **替代方案**：直接使用类
- **示例**：
  ```typescript
  class SomeObject {
    public f: string;
    constructor(s: string) {
      this.f = s;
    }
  }
  
  function fn(s: string): SomeObject {
    return new SomeObject(s);
  }
  ```

### 3. 不支持构造函数类型
- **规则**：不能使用构造函数类型语法
- **替代方案**：使用 lambda 函数
- **示例**：
  ```typescript
  class Person {
    constructor(public name: string, public age: number) { }
  }
  
  // ❌ 错误
  type PersonCtor = new (name: string, age: number) => Person;
  
  // ✅ 正确
  type PersonCtor = (name: string, age: number) => Person;
  function createPerson(Ctor: PersonCtor, name: string, age: number): Person {
    return Ctor(name, age);
  }
  ```

### 4. 函数声明不能作为值使用
- **规则**：通过 `function` 声明的函数不能作为值传递
- **替代方案**：使用函数表达式或箭头函数
- **示例**：
  ```typescript
  // ❌ 错误
  function foo() {
    console.log("foo");
  }
  setTimeout(foo, 1000);
  
  // ✅ 正确
  const foo = () => {
    console.log("foo");
  };
  setTimeout(foo, 1000);
  ```

### 5. 不支持对函数声明属性
- **规则**：不能给函数声明添加属性
- **替代方案**：使用类封装
- **示例**：
  ```typescript
  // ❌ 错误
  function greet(name: string): void {
    console.log("Hello, " + name);
  }
  greet.count = 0;
  
  // ✅ 正确
  class Greeter {
    count: number = 0;
    greet(name: string): void {
      console.log("Hello, " + name);
    }
  }
  ```

### 6. 不支持 Function.apply 和 Function.call
- **规则**：不能使用 `apply` 和 `call` 方法
- **原因**：this 语义仅限于 class 中的传统 OOP 风格

---

## 五、其他重要规则

### 1. 不支持结构化类型系统
- **规则**：采用名义类型系统，类型兼容性基于类型名称
- **影响**：即使两个类型结构相同，没有显式继承也不能互相赋值
- **示例**：
  ```typescript
  type A = { x: number; };
  type B = { x: number; };
  
  // ❌ 错误：即使结构相同也不能赋值
  let a: A = { x: 1 };
  let b: B = a;
  
  // ✅ 正确：显式类型转换
  let b: B = a as B;
  ```

### 2. any 类型的特殊处理
- **规则**：UTS 中的 `any` 与 TS 不同，是跨端类型
- **特点**：表示"任意的非空类型"，使用时需要类型转换
- **示例**：
  ```typescript
  let value: any = "hello";
  // 需要转换后才能访问具体方法
  console.log((value as string).toUpperCase());
  ```

---

## 总结

当 AI 工具（如 Cursor）处理 UTS 代码时，应遵循以下核心原则：

1. **严格类型检查**：所有变量必须明确类型，不能使用 `undefined`
2. **显式优于隐式**：避免隐式类型转换，显式声明类型
3. **类优先**：优先使用 `class` 和 `type`，而非 `interface` 或对象字面量
4. **顶层声明**：所有类型定义必须在顶层作用域
5. **强类型约束**：条件语句、函数参数等必须使用明确类型
6. **跨平台兼容**：确保代码在 Kotlin 和 Swift 平台都能编译通过

遵循这些规则，可以帮助 AI 工具生成更符合 UTS 规范的代码，减少编译错误和运行时问题。
