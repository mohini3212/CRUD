// import { useEffect, useState } from "react";
// import { deletePost, getPost } from "../Api/PostApi";
// import { Form } from "./Form";

// // import { getPost } from "./Api/PostApi";

// export const Posts = () => {
//     const [data, setData] = useState([])
//     const [updateDataApi, setUpdateDataApi] = useState({

//     })

//     const getPostData = async () => {
//         const res = await getPost()
//         console.log(res.data)
//         setData(res.data)
//     }

//     useEffect(() => {
//         getPostData();
//     }, [])

//     // function to delete post .we have to delete from actual data
//     const handleDeletePost =async(id)=>{
//            try {
//         const res = await  deletePost(id);
//         if(res.status ===200){
//             // when we click particular card then it 
//             const newUpdatedPosts = data.filter((curPost)=>{
// return curPost.id !== id;
//             })
//             setData (newUpdatedPosts);
//         }
//         else{
//             console.log("failed to delete the post:",res.status)
//         }
//     } catch (error) {
//                 console.log(error)
//               }

//           }

//         //  handle post data
//          const handleUpdatePost = (curElem)=> setUpdateDataApi(curElem)


//     return(
//     <>
//     <section className="section-form">
//         <Form
//          data={data}
//           setData={setData}
//            updateDataApi={updateDataApi}
//          setUpdateDataApi={setUpdateDataApi}/>
//     </section>

//      <section className="section-post">
//              <ol>
//             {
//                 data.map((curElem) => {
//                     const { id, body, title } = curElem;
//                     return (
//                         <li key={id}>
//                             <p>Title: {title}</p>
//                             <p>Body: {body}</p>
//                             <button onClick={()=> handleUpdatePost(curElem)}>Edit</button>
//                             <button className="btn-delete" onClick={()=> handleDeletePost(id)}>Delete</button>
//                         </li>
//                     )
//                 })
//             }
//         </ol>
//     </section>
//     </>
//     )
// }


import { useEffect, useState } from "react";
import { deletePost, getPost } from "../Api/PostApi";
import { Form } from "./Form";

// import { getPost } from "./Api/PostApi";

export const Posts = () => {
    const [data, setData] = useState([])
    const [updateDataApi, setUpdateDataApi] = useState({

    })

    const getPostData = async () => {
        const res = await getPost()
        console.log(res.data)
        setData(res.data)
    }

    useEffect(() => {
        getPostData();
    }, [])

    // function to delete post .we have to delete from actual data from api
    const handleDeletePost = async (id) => {
        try {
            const res = await deletePost(id);
            if (res.status === 200) {
                // when we click particular card then it 
                const newUpdatedPosts = data.filter((curPost) => {
                    return curPost.id !== id;
                })
                setData(newUpdatedPosts);
            }
            else {
                console.log("failed to delete the post:", res.status)
            }
        } catch (error) {
            console.log(error)
        }

    }

    //  handle post data
    const handleUpdatePost = (curElem) => setUpdateDataApi(curElem)


    return (
        <>
            <section className="container">
                <div className="card">
                    <section >
                        <Form
                            data={data}
                            setData={setData}
                            updateDataApi={updateDataApi}
                            setUpdateDataApi={setUpdateDataApi} />
                    </section>

                    <section className="">
                        <ol>
                            <div className="grid grid-three-cols">
                                {
                                    data.map((curElem) => {
                                        const { id, body, title } = curElem;
                                        return (

                                            <li key={id} className="section-post">
                                                <p><span>Title:</span> {title}</p>
                                                <p className="para"><span>Body:</span> {body}</p>
                                                <button onClick={() => handleUpdatePost(curElem)} className="btn1">Edit</button>
                                                <button className="btn2" onClick={() => handleDeletePost(id)} >Delete</button> {/* if you delete data so which data you click that id tell which data you click it */}
                                            </li>

                                        )
                                    })
                                }
                            </div>
                        </ol>

                    </section>
                </div>

            </section>
        </>
    )
}