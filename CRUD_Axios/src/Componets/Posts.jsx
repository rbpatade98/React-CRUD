import { useEffect, useState, useRef } from "react";
import { getPost } from "../api/Postapi";
import { deletePost } from "../api/Postapi";
import "../App.css"
import { Form } from "./Form";
export const Posts = () =>{
  
    const [data,setData] = useState([])
    const [updateDataApi, setUpdateDataApi] = useState({})
    const formRef = useRef(null);
    

  const getPostData = async() =>{
    const res = await getPost()
    console.log(res)
    setData(res.data)
  }

  useEffect (() =>{
    getPostData();
  },[])

  //function to delete
  const handleDeletePost = async (id) =>{
    try {
        const res = await deletePost(id)
        if (res.status === 200){
            const newUpdatedPost = data.filter ((curPost)=>{
                    return curPost.id !== id
            })
        setData(newUpdatedPost)
        }
    } catch (error) {
        console.log(error)
    }
    
  }

  //update
  const handleUpdatePost = (curElem) => {
  setUpdateDataApi(curElem);

  formRef.current?.scrollIntoView({
    behavior: "smooth"
  });
}
 
  return (
    <>
    <section className="section-form"  ref={formRef}>
    <Form data={data}
            setData={setData} 
            updateDataApi={updateDataApi} 
            setUpdateDataApi={setUpdateDataApi}/>
    </section>
  <section className="section-post">
    <ul>
        {
            data.map((curElem)=>{
                const {id, body, title } = curElem
                 return(
                    <li key={id}>
                        <p>{id}.</p>
                        <p>{title}</p>
                        <p>{body}</p>
                        <div className="button-group">
                        <button onClick={()=> handleUpdatePost(curElem)}>Edit</button>
                        <button onClick={()=> handleDeletePost(id)}>Delete</button>
                        
                        </div>
                    </li>

                )
            })
        }
    </ul>
  </section>
  </>
  )
}