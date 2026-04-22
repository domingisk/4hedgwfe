// pb_hooks/seed.pb.js
// Выполняется при старте PocketBase — создаёт роли и admin-пользователя
// если они ещё не существуют.
onBootstrap((e) => {
  e.next();

  const app = $app;

  // ── 1. Создать роли ──────────────────────────────────────────────────────
  const rolesCollection = app.findCollectionByNameOrId("roles");

  const defaultRoles = [
    { id: "role_admin", name: "Администратор",
      pages: ["dashboard","raw","pkg","products","plan","calendar","requests","rbac"] },
    { id: "role_ceh", name: "Мастер цеха",
      pages: ["dashboard","raw","pkg","products","plan","calendar","requests"] },
    { id: "role_mag", name: "Магазин",
      pages: ["dashboard","products","requests","calendar"] },
    { id: "role_opt", name: "Опт",
      pages: ["dashboard","products","requests","calendar"] },
  ];

  for (const rd of defaultRoles) {
    try {
      app.findRecordById("roles", rd.id);
      // уже существует — пропускаем
    } catch {
      const rec = new Record(rolesCollection);
      rec.set("id",    rd.id);
      rec.set("name",  rd.name);
      rec.set("pages", rd.pages);
      app.save(rec);
      console.log("✔ роль создана:", rd.name);
    }
  }

  // ── 2. Создать admin-пользователя ────────────────────────────────────────
  try {
    app.findAuthRecordByUsername("users", "admin");
    // уже существует
  } catch {
    const usersCol = app.findCollectionByNameOrId("users");
    const admin = new Record(usersCol);
    admin.set("username",  "admin");
    admin.set("name",      "Администратор");
    admin.set("email",     "admin@konditer.local");
    admin.set("roleId",    "role_admin");
    admin.setPassword("admin123");
    admin.set("verified",  true);
    app.save(admin);
    console.log("✔ пользователь admin создан (пароль: admin123)");
  }
});
