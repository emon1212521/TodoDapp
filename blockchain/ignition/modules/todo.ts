import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const TodoModule = buildModule("TodoModule", (m) => {
  const todoList = m.contract("TodoList");

  return { todoList };
});

export default TodoModule;
