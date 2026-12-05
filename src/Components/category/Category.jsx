import axios from "axios";
import './Category.css';
import { useEffect, useState } from "react";
function Category(){
    const [getCategoryData,setCategoryData] =useState({
        name:"",
        description:""
});

const [getError,setError]=useState({});
const [getEditcategoryId,setEditcategoryId] = useState(null);

const [getsubmitcategoryData,setsubmitCategoryData] = useState([]);

const handelInput = (event) =>{                     //the handelInput event  start
    const {name,value} = event.target;
    setCategoryData({
        ...getCategoryData,
        [name]:value
    })
}                                                   // the End of HandleInput Event                            


const SubmitData = async() =>{                      // SubmitData Function  start
    const validationError = validate();
    setError(validationError);
    if(Object.keys(validationError).length === 0){
        console.log(getCategoryData);
        const payload = {
            name:getCategoryData.name,
        description:getCategoryData.description
        }
        try {
            const response = await axios.post('http://localhost:5000/api/add-category',payload);
            if (response.data.status === 200){
                fetchCategoryData();
                resetCategory();
                alert('Category Submitted Successfuly');
            }
        } catch (error) {
            console.error('Error Submitting Category', error);
        }
    }
}                                                   // SubmitData Function End

const updateData = async() =>{                      // UpdateData Function Start
    const validationErrors = validate();
    setError(validationErrors);
    
    if(Object.keys(validationErrors).length === 0) {
        const payload = {
            name:getCategoryData.name,
            description:getCategoryData.description
        }
        try {
            const response = await axios.put(`http://localhost:5000/api/update-category/${getEditcategoryId}`, payload);
            if(response.data.status === 200){
                resetCategory();
                fetchCategoryData();
                alert('Category Update Successfully');
            }
        } catch (error) {
            console.error('Error Submitting form:',error);
        }
    }
}                                                   // UpdateData Function End

const deletecategory = async (categoryId) =>{       // Deletecategory Function Start
    try {
        const response = await axios.delete(`http://localhost:5000/api/delete-category/${categoryId}`);
        if(response.data.status === 200){
            fetchCategoryData ();
            alert ('Category Deleted Successfully');
        }
    } catch (error) {
        console.error('Error Delete Category', error)
    }
}                                                       // Deletecategory Function End

const resetCategory = () => {                           // resetCategory Function Start
    setCategoryData({
        name:"",
        description:""
    });
    setError({});
}                                                           // resetCategory Function End

useEffect(() =>{                                            // useEffect se Ham fetchCategoryData Function ko call kiya hai 
    fetchCategoryData();
},[]);

const fetchCategoryData = async() =>{                       
    try {
        const response = await axios.get(`http://localhost:5000/api/get-category`);
        if(response.data.status === 200){
            setsubmitCategoryData(response.data.data);
        }
    } catch (error) {
        console.error('Error Fetching Category Data', error);
    }
}
useEffect(() =>{
    console.log ('Submitted Category Data', getsubmitcategoryData);
})

const validate = () =>{
    const newError = {};
    if(getCategoryData.name.trim() === ""){
        newError.name = "Full Category Name Is Required";
    }
    if (getCategoryData.description.trim() === ""){
        newError.description =" Description is Required";
    }
    return newError;
}

const editsCategory = (Category) =>{
    setEditcategoryId(Category._id);
    setCategoryData({
        name: Category.name,
        description:Category.description
    });
}

return(
    <div className="category-container">
        <div className="category-input">
            <h2>Category Input</h2>
            <div className="category">
            <label htmlFor="Name">Name</label>
            <input type="text" name="name" id="name" value={getCategoryData.name} onChange={handelInput} />
            {
                getError.name && <p className="error">{getError.name}</p>}
            </div>
            <div className="category">
            <label htmlFor="description">Description</label>
            <textarea name="description" id="description" value={getCategoryData.description} onChange={handelInput} /> 
            {getError.description && <p className="error">{getError.description}</p>}
            </div>
            <button type="submit" className="re-btn" onClick={getEditcategoryId ? updateData : SubmitData}>{getEditcategoryId ? 'Update' : 'Submit'}
            </button>
        </div>
        <div className="category-submit-table">
        <h3>Category Submit ({getsubmitcategoryData.length})</h3>
        {getsubmitcategoryData.length === 0 && <p>No Category Submitted Yet.</p>}
        {getsubmitcategoryData.length > 0 &&(
            <table className="category-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {getsubmitcategoryData.map((category,index) =>(
                        <tr key={index}>
                        <td>{category.name}</td>
                        <td>{category.description}</td>
                        <td>
                            <button className="re-btn font-btn edit-btn" onClick={()=> editsCategory(category)}>Edit</button>
                            &nbsp;
                            <button className="re-btn font-btn delete-btn" onClick={()=>deletecategory(category._id)}>Delete</button>
                        </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        )}

        </div>
    </div>
);

}





export default Category;