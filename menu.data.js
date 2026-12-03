const menuData = {
  version: "20261202a",
  categories: [
    {
      id: "tacos",
      name: "Tacos Tradicionales",
      items: [
        { id: "taco_bistec", name: "Taco de Bistec", price: 30, category: "tacos" },
        { id: "taco_pollo", name: "Taco de Pollo", price: 30, category: "tacos" }
      ]
    }
  ],
  users: [
    { id: "caja_1", name: "Caja Principal", role: "cashier", pin: "1234" },
    { id: "mesero_1", name: "Mesero 1", role: "waiter", pin: "1111" },
    { id: "dueno", name: "Dueño", role: "admin", pin: "0000" }
  ]
};

window.menuData = menuData;