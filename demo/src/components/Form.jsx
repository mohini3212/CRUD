// import { useEffect, useState } from "react"
// import { postData } from "../Api/PostApi";

// export const Form=({data, setData, updateDataApi, setUpdateDataApi,})=>{
// const[addData, setAddData]= useState({
//     title: "",
//     body: "",
// })

// let isEmpty = Object.keys(updateDataApi).length===0

// // get the updated data and add into input field
// useEffect(()=>{
//     updateDataApi && setAddData({
//     title:updateDataApi.title||"",
//     body:updateDataApi.body||"",
// })
// },[updateDataApi])

// const handleInputChange =(e)=>{
// const name =  e.target.name;
// const value = e.target.value;

// setAddData((prev)=>{
// // console.log(prev)

// return{
//     // previovs data ma add karne ka liye
//     ...prev,
//     [name]:value,
// }
// })
// };

// const addPostData = async()=>{
//   const res= await postData(addData)
//   console.log("res",res);

//   if((res.status === 201)){
//     setData([...data, res.data])// whatever the previous data  same as that why we write (...data).and res.data add new data
//     setAddData({title:"", body:""})

//   }
// }
// // updatePostData .how to upadate in api
// const updatePostData= async()=>{
//     try {
//         const res = await updateDataApi(updateDataApi.id, addData);
//         console.log(res) ;

// if(res.status===200){
//     setData((prev)=>{
//         return prev.map((curElem)=>{
//            return curElem.id ===  res.data.id ? res.data: curElem;
//         })
//     })
//     setAddData({title:"", body:""});
//     setUpdateDataApi({})
// }

//     } catch ({error}) {
//      console.log(error) 
//     }

// }

// // form submission
// const handleFormSubmit  = (e)=>{
// e.prevebtDefault();
// const action = e.nativeEvent.submitter.value;
// addPostData()

// if(action ==="Add"){
//    addPostData ()
// }else if(action==="Edit"){
// updatePostData()
// }
// }
//     return(
//        <form onSubmit={handleFormSubmit}>
//         <div>
//             <label htmlFor="title"></label>
//             <input type="text" 
//             autoComplete="off"
//             id="title"
//             name="title"
//                         placeholder="Add Title"
//                         value={addData.title}
//             onChange={handleInputChange}/>
//         </div>

//         <div>
//             <label htmlFor="body"></label>
//             <input
//              type="text"
//                autoComplete="off"
//               name="body"
//               placeholder="Add Post"
//                id="body" 
//                value={addData.body}
//             onChange={handleInputChange}/>

//         </div>
//         <button type="submit" value= {isEmpty ? "Add" : "Edit"}>
//             {isEmpty ? "Add" : "Edit"}
//         </button>
//        </form>
//     )
// }

import { useEffect, useState } from "react"
import { postData } from "../Api/PostApi";

export const Form = ({ data, setData, updateDataApi, setUpdateDataApi, }) => {
    const [addData, setAddData] = useState({
        title: "",
        body: "",
    })

    let isEmpty = Object.keys(updateDataApi).length === 0

    // get the updated data and add into input field
    useEffect(() => {
        updateDataApi && setAddData({
            title: updateDataApi.title || "",
            body: updateDataApi.body || "",
        })
    }, [updateDataApi])

    const handleInputChange = (e) => {
        const name = e.target.name;
        const value = e.target.value;

        setAddData((prev) => {
            return {
                // previovs data ma add karne ka liye
                ...prev,
                [name]: value,
            }
        })
    };

    const addPostData = async () => {
        const res = await postData(addData)
        console.log("res", res);

        if ((res.status === 201)) {
            setData([...data, res.data])// whatever the previous data  same as that why we write (...data).and res.data add new data
            setAddData({ title: "", body: "" })

        }
    }
    // updatePostData .how to upadate in api
    const updatePostData = async () => {
        try {
            const res = await updateDataApi(updateDataApi.id, addData);
            console.log(res);

            if (res.status === 200) {
                setData((prev) => {
                    return prev.map((curElem) => {
                        return curElem.id === res.data.id ? res.data : curElem;
                    })
                })
                setAddData({ title: "", body: "" });
                setUpdateDataApi({})
            }

        } catch ({ error }) {
            console.log(error)
        }

    }

    // form submission
    const handleFormSubmit = (e) => {
        e.preventDefault();
        const action = e.nativeEvent.submitter.value;
        addPostData()

        if (action === "Add") {
            addPostData()
        } else if (action === "Edit") {
            updatePostData()
        }
    }
    return (
        <form onSubmit={handleFormSubmit}>
            <div className="grid grid-two-cols ">
                <div className="input-box">
                    <div>
                        <label htmlFor="title"></label>
                        <input type="text"
                            autoComplete="off"
                            id="title"
                            name="title"
                            placeholder="Add Title"
                            value={addData.title}
                            onChange={handleInputChange} />
                    </div>

                    <div>
                        <label htmlFor="body"></label>
                        <input
                            type="text"
                            autoComplete="off"
                            name="body"
                            placeholder="Add Post"
                            id="body"
                            value={addData.body}
                            onChange={handleInputChange} />

                    </div>
                </div>
                <button type="submit" value={isEmpty ? "Add" : "Edit"} className="btn">
                    {isEmpty ? "Add" : "Edit"}
                </button>
            </div>
        </form>
    )
}