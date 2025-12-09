const plugin = (name) => {
  let _dataList = [];

  function validateData(data) {
    return (
      typeof data === "object" && Object.keys(data).length !== 0 && !data.id
    );
  }

  function add(data) {
    if (!validateData(data)) {
      throw new Error("Invalid data");
    }

    const dataToAdd = { id: _dataList.length, ...data };

    _dataList.push(dataToAdd);
  }

  function remove(id) {
    if (typeof id !== "number") {
      throw new Error("Invalid id");
    }
    _dataList = _dataList.filter((data) => data.id !== id);
  }

  function destroy() {
    _dataList = [];
  }

  function update(id, newFields) {
    if (!validateData(newFields)) {
      throw new Error("Invalid data");
    }

    _dataList = _dataList.map((data) => {
      if (data.id === id) {
        return { ...data, ...newFields };
      }
      return data;
    });
  }

  function get(id) {
    if (typeof id !== "number") {
      throw new Error("Invalid id");
    }

    return _dataList.find((data) => data.id === id);
  }

  function list() {
    return _dataList;
  }

  return {
    name,
    add,
    remove,
    destroy,
    update,
    get,
    list,
  };
};

const userService = plugin("userService");

try {
  userService.add({
    name: "nozk",
    age: 55,
    profession: "programmer",
  });
  userService.add({
    name: "nozkassaurusrex",
    age: 30,
    profession: "programmer",
  });
  userService.add({
    name: "nozkdaBeast",
    age: 18,
    profession: "programmer",
  });

  userService.add({});
  userService.add({ id: 33 });
  userService.update(1, 3);
  console.log(userService.list());
  console.log(userService.get(0));
  userService.update(1, { school: "CFA" });
  console.log(userService.list());
  userService.remove(2);
  console.log(userService.list());
  userService.destroy();
  console.log(userService.list());
} catch (error) {
  console.log(error.message);
}
