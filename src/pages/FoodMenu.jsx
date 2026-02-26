import { useState } from "react";
import DeleteModal from "../components/DeleteModal";

const FoodMenu = () => {
  const [foodMenuList, setFoodMenuList] = useState([
    {
      id: 1,
      name: "Pizza",
      price: 10,
      description: "Delicious cheese pizza with tomato sauce and mozzarella",
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=481&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 2,
      name: "Burger",
      price: 8,
      description: "Juicy beef burger with lettuce, tomato, and cheese",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=481&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newFoodItem = {
      id: foodMenuList.length + 1,
      name,
      description,
      price,
      image,
    };
    setFoodMenuList([...foodMenuList, newFoodItem]);
    setName("");
    setDescription("");
    setPrice("");
    setImage("");
  };

  const handleEdit = (data) => {
    setName(data.name);
    setDescription(data.description);
    setPrice(data.price);
    setImage(data.image);
    setEditId(data.id);
    setIsEdit(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();

    const foundItem = foodMenuList.find((item) => item.id === editId);

    foundItem.name = name;
    foundItem.description = description;
    foundItem.price = price;
    foundItem.image = image;

    setName("");
    setDescription("");
    setPrice("");
    setImage("");
    setIsEdit(false);
    setEditId(null);
  };

  const [modalState, setModalState] = useState({
    isOpen: false,
    deleteId: null,
  });

  const handleDelete = () => {
    const updatedList = foodMenuList.filter(
      (item) => item.id !== modalState.deleteId,
    );
    setFoodMenuList(updatedList);
    setModalState({
      isOpen: false,
      deleteId: null,
    });
  };

  return (
    <div className="flex-between">
      <div className="flex-col">
        <h1 className="title">Food Menu</h1>
        {foodMenuList.map((item) => (
          <div key={item.id} className="card">
            <h2 className="subtitle">{item.name}</h2>
            <p className="description">{item.description}</p>
            <p className="description">Price: ${item.price}</p>
            <img
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
              src={item.image}
              alt={item.name}
            />

            <div>
              <button
                style={{ marginRight: "10px" }}
                onClick={() => handleEdit(item)}
              >
                Edit
              </button>
              <button
                onClick={() => {
                  setModalState({
                    ...modalState,
                    deleteId: item.id,
                    isOpen: true,
                  });
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div>
        <h2 className="title">
          {isEdit ? "Edit Food Item" : "Add New Food Item"}
        </h2>
        <form
          className="flex-col"
          onSubmit={isEdit ? handleEditSubmit : handleSubmit}
        >
          <input
            type="text"
            placeholder="Food Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <textarea
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <input
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
          <button type="submit">{isEdit ? "Update Food" : "Add Food"}</button>
        </form>
      </div>

      <DeleteModal
        isOpen={modalState.isOpen}
        setIsOpen={(isOpen) => setModalState({ ...modalState, isOpen })}
        handleDelete={handleDelete}
      />
    </div>
  );
};

export default FoodMenu;
