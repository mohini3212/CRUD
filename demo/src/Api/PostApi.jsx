import axios from "axios"
 const api = axios.create({
    baseURL:"https://jsonplaceholder.typicode.com"
 })

//  get methods

export const getPost = ()=>{
return api.get("/posts")
}

// delete method
export const deletePost =(id)=>{
   return api.delete(`/posts/${id}`)
}

// post  method

export const postData =(post)=>{
   return api.post("/posts",post) //  this post we have to add
}

// put method
export const upadate =(id,post)=>{
   return api.put(`/posts/${id}`,post)
}