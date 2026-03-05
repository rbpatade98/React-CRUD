import { useEffect, useState } from "react";
import { PostData, updateData } from "../api/Postapi";

export const Form = ({ data, setData, updateDataApi, setUpdateDataApi }) => {
  const [addData, setAddData] = useState({
    title: "",
    body: ""
  });

  // Check if updateDataApi is empty (new post vs edit)
  const isEmpty = Object.keys(updateDataApi).length === 0;

  // Populate form when editing
  useEffect(() => {
    if (!isEmpty) {
      setAddData({
        title: updateDataApi.title || "",
        body: updateDataApi.body || "",
      });
    } else {
      setAddData({ title: "", body: "" });
    }
  }, [updateDataApi, isEmpty]);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAddData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Add new post
  const addPostData = async () => {
    try {
      const res = await PostData(addData);
      if (res.status === 201) {
        const newPost = { ...res.data, id: data.length + 1 };
        setData((prev) => [...prev, newPost]);
        setAddData({ title: "", body: "" });
      }
    } catch (error) {
      console.log("Error adding post:", error);
    }
  };

  // Update existing post
  const updatePostData = async () => {
  try {
    // 1️⃣ Call API to update post
    const res = await updateData(updateDataApi.id, addData);
    console.log("Update response:", res);

    // 2️⃣ Update local state
    setData((prev) =>
      prev.map((cur) =>
        cur.id === updateDataApi.id ? { ...cur, ...addData } : cur
      )
    );

    // 3️⃣ Clear form (just like Add)
    setUpdateDataApi({});           // exit edit mode
    setAddData({ title: "", body: "" }); // clear form

  } catch (error) {
    console.log("Error updating post:", error);
    // form stays filled if update fails
  }
};

  // Form submission
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (isEmpty) {
      addPostData();
    } else {
      updatePostData();
    }
  };

  return (
    <form onSubmit={handleFormSubmit}>
      <section className="section-post">
        <div className="form-container">
          <input
            type="text"
            autoComplete="off"
            name="title"
            placeholder="Enter Title..."
            value={addData.title}
            onChange={handleInputChange}
          />

          <textarea
            autoComplete="off"
            name="body"
            placeholder="Enter body..."
            value={addData.body}
            onChange={handleInputChange}
          />

          <button type="submit">
            {isEmpty ? "Add" : "Save"}
          </button>
        </div>
      </section>
    </form>
  );
};