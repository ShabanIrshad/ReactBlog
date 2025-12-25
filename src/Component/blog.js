import '../index.css';
import { useState ,useRef,useEffect} from 'react';
import { db } from '../firebaseConfig';
import {collection,addDoc, deleteDoc,doc, onSnapshot} from 'firebase/firestore';

// function blogReducer(state,action){
//     switch(action.type){
//         case "ADD":
//             return [action.blog,...state];
//         case "REMOVE":
//             return state.filter((blog,index)=> index!==action.index);
//         default:
//             return [];
//     }
// }

export default function Blog(){

    // const [title,setTitle]=useState("");
    // const [content,setContent]=useState("");
    const [formData,setFormData]=useState({title:"",content:""});
    const [blogs,setBlogs]=useState([]);
    // const [blogs,dispatch]=useReducer(blogReducer,[]);
    const titleRef=useRef(null);
    useEffect(()=>{
        titleRef.current.focus();
    },[]);

    useEffect(()=>{
        // async function fetchData(){
        //     const snapShot=await getDocs(collection(db,"blogs"));
        //     const blogs=snapShot.docs.map(doc=>{
        //         return{
        //             id:doc.id,
        //             ...doc.data()
        //         }
        //     });
        //     // console.log(blogs);
        //     setBlogs(blogs);

        // }
        // fetchData();
        onSnapshot(collection(db,'blogs'),(snapShot)=>{
            const blogs=snapShot.docs.map(doc=>{
                return{
                    id:doc.id,
                    ...doc.data()
                }
            });
            // console.log(blogs);
            setBlogs(blogs);
        })
    },[]);

    useEffect(()=>{
        if(blogs.length && blogs[0].title){
            document.title=blogs[0].title;
        }else{
            document.title='No Blogs!'
        }
        
    },[blogs]);

    async function handleSubmit(e){
        e.preventDefault();
        setBlogs([{title:formData.title,content:formData.content},...blogs]);
        // dispatch({type:'ADD',blog:{title:formData.title,content:formData.content}});
        await addDoc(collection(db,"blogs"),{
            title:formData.title,
            content:formData.content
        })
        setFormData({title:"",content:""});
        titleRef.current.focus();
    }
    async function handleDelete(id){
    //    setBlogs(blogs.filter((blog,index)=>i!==index));
    // dispatch({type:'REMOVE',index:i})
        console.log('inDelete');
        await deleteDoc(doc(db,"blogs",id));

    }
    return <>
        <div className='blog-container'>
            <h1>Write a Blog!</h1>
            <div className='container'>
                <form onSubmit={handleSubmit}>
                    <label >Title</label><br></br>
                    <input ref={titleRef} type='text' id='title' value={formData.title} onChange={(e)=>setFormData({title:e.target.value,content:formData.content})} placeholder="Enter Title here.."/><hr></hr>
                    <label >Content</label><br></br>
                    <textarea id='content' value={formData.content} onChange={(e)=>setFormData({title:formData.title,content:e.target.value})} rows='10' cols='40' placeholder="Blog Content..."></textarea><hr>
                    </hr>
                    <button className='add-button' id='add-button'>ADD</button>
                </form>
            </div>
            <hr></hr>
            <h2>Blogs!</h2>
            <div id='result-container'>
                {blogs.map((blog,i)=>{
                   return  <div className='result' key={i}>
                        <h3>{blog.title}</h3>
                        <div className='line'></div>
                        <p>{blog.content}</p>
                        <button id='delete-button' onClick={()=>handleDelete(blog.id)}>Delete</button>
                    </div>    
                })}
            </div>
        </div>
    </>
}