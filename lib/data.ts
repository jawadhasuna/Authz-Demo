// ---- Fake database (no real DB needed for the demo) ----

export type Role = "user" | "admin";

export type User = {
  id: number;
  name: string;
  emoji: string;
  role: Role;
  // AUTHENTICATION ke liye. Asli app me yahan plain password NAHI hota --
  // sirf uska hash (bcrypt / argon2) rakha jata hai. Yeh demo hai, isliye saada.
  password: string;
};

export type Order = {
  id: number;
  userId: number; // who OWNS this order
  pizza: string;
  price: number;
  secretNote: string;
};

export const users: User[] = [
  { id: 1, name: "Ali", emoji: "🧑‍💻", role: "user", password: "ali123" },
  { id: 2, name: "Sara", emoji: "👩‍🎨", role: "user", password: "sara123" },
  { id: 3, name: "Boss", emoji: "🕴️", role: "admin", password: "boss123" },
];

export const orders: Order[] = [
  { id: 1, userId: 1, pizza: "Pepperoni Party", price: 1200, secretNote: "Deliver before my mom gets home" },
  { id: 2, userId: 2, pizza: "Extra Cheese Overload", price: 1500, secretNote: "Do NOT tell my gym trainer" },
  { id: 3, userId: 2, pizza: "Pineapple Crime Scene", price: 1300, secretNote: "Yes I like pineapple. Fight me." },
  { id: 4, userId: 1, pizza: "Midnight Garlic Bomb", price: 900, secretNote: "Ring the bell quietly, roommate is asleep" },
];

export function getUser(id: number) {
  return users.find((u) => u.id === id);
}

export function getOrder(id: number) {
  return orders.find((o) => o.id === id);
}

export function getOrdersFor(userId: number) {
  return orders.filter((o) => o.userId === userId);
}
