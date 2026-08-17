// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

contract TodoList{
  uint256 public nextId = 1;

  struct Todo{
    string text;
    uint256 id;
    address owner;
    bool isComplete;
  }
  uint256[] public todoIds;

  mapping(uint256 => Todo) public todos;
  event TodoCreated(uint256 id, string text, address owner);
  event TodoToggled(uint256 id, bool isComplete);

  function createTodo(string memory _text) public{
    require(bytes(_text).length > 0 , "Todo can't be empty");

    uint256 currentId = nextId;
    todos[currentId] = Todo({
      text: _text,
      id: currentId,
      owner: msg.sender,
      isComplete: false
    });

    todoIds.push(currentId);
    nextId++;

    emit TodoCreated(currentId, _text, msg.sender);
  }


  function toggledTodo(uint256 _id) public{
    require(_id > 0 && _id < nextId, "Todo is not vailid");

    Todo storage todo = todos[_id];

    require(todo.owner == msg.sender , "You are not the owner off");

    todo.isComplete = !todo.isComplete;

    emit TodoToggled(_id, todo.isComplete);
  }

  function getTodos() public view returns(uint256){
    return todoIds.length;
  }

  function getTodoByIndex(uint256 _index) public view returns(uint256, string memory, bool){
    require(_index < todoIds.length , "Todos index myst be gratter than des");

    uint256 todoId = todoIds[_index];

    Todo storage todo = todos[todoId];

    return (todo.id, todo.text, todo.isComplete);
  }

function deleteTodo(uint256 _id) public {
    require(_id > 0 && _id < nextId, "Todo is not valid");
    require(todos[_id].owner == msg.sender, "Not the owner");

    delete todos[_id];

    for (uint256 i = 0; i < todoIds.length; i++) {
        if (todoIds[i] == _id) {
            todoIds[i] = todoIds[todoIds.length - 1];
            todoIds.pop();
            break;
        }
    }
}

}
