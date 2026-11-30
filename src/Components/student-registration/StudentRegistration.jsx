import axios from "axios";
import './StudentRegistration.css';
import { useEffect, useState } from "react";
function StudentRegistration(){



    const [getFormData,setFormData] = useState({
        fullName:"",
        email:"",
        phone:"",
        password:"",
        gender:"male"
    });

    const [getError,setErrors] =useState({});

    
    const [getEditstudentId,setEditstudentId] = useState(null);

    const [getsubmitFormData,setsubmitFormData] = useState([]);

    const handelInput = (event) =>{
        const {name,value} = event.target;
        // console.log (name,value);
        setFormData({
            ...getFormData,
            [name]:value
        })
    }

    

    const SubmitData = async() =>{
        // console.log(getFormData);
        const validationError = validate();
        setErrors(validationError);
        if(Object.keys(validationError).length === 0){
            // setsubmitFormData(getFormData);
            // resetForm();
            // alert('Form submitted successfully');

            console.log(getFormData);

            const payload = {
                fullName: getFormData.fullName,
                email: getFormData.email,
                phone: getFormData.phone,
                password: getFormData.password,
                gender: getFormData.gender 
            }
            try {
                const response = await axios.post('http://localhost:5000/api/create-user',payload);
                if (response.data.status === 200){
                    // setsubmitFormData(response.data.data);
                    fetchStudentData();
                    resetForm();
                    alert('Form submitted successfuly');
                }
            } catch (error) {
                console.error('Error submitting form', error);
            }
        }
    }


    const updateData = async() =>{
        const validationErrors = validate();
        setErrors(validationErrors);
        if(Object.keys(validationErrors).length === 0) {
            
            const payload = {
                fullName: getFormData.fullName,
                email: getFormData.email,
                phone:getFormData.phone,
                password: getFormData.password,
                gender: getFormData.gender ==="" ? 'male' : getFormData.gender

            }
            try {
                const response = await axios.put(`http://localhost:5000/api/update-user/${getEditstudentId}`, payload);
                if(response.data.status === 200){
                    // setEditstudentId(null);
                    resetForm();
                    fetchStudentData();
                    alert('Form updated successfully');
                }
            } catch (error) {
                console.error('Error submitting form:', error);
            }
        }
    }

    const deletestudent = async (studentId) =>{
        try {
            const response = await axios.delete(`http://localhost:5000/api/delete-user/${studentId}`);
            if(response.data.status === 200){
                fetchStudentData ();
                alert ('student deleted successfully');
            }
        } catch (error) {
            console.error('Error Delete student:', error)
        }
    }



    const resetForm = () => {
        setFormData({
        fullName:"",
        email:"",
        phone:"",
        password:"",
        confirmPassword:"",
        gender:""
        });
        setErrors({});
    }

    useEffect(() =>{
        fetchStudentData();
    },[]);

    const fetchStudentData = async() =>{
        try {
            const response = await axios.get('http://localhost:5000/api/get-user');
            if(response.data.status === 200){
                setsubmitFormData(response.data.data);
            }
            
        } catch (error) {
            console.error('Error fetching student data', error);
            
        }
    }
    useEffect(() => {
        console.log ('Submitted Form Data:', getsubmitFormData);
    })


    const validate = () =>{
        const newError = {};
        if(getFormData.fullName.trim() === ""){
            newError.fullName = "Full Name is required";
        }

        if (getFormData.email.trim() === ""){
            newError.email = " Email is required";
        } else if(!getFormData.email.includes("@")){
            newError.email = "Email is not valid";
        }

        if(!/^[0-9]{10}$/.test(getFormData.phone)){
            newError.phone = "Phone number must be 10 digits";
        }

        

        if(getFormData.password.length < 6 ){
            newError.password =" password must be at least 6 characters";
        }
        
        if(getFormData.password !== getFormData.confirmPassword ){
            newError.confirmPassword =" password do not match";
        }
        return newError;
    }

    const editstudent = (student) =>{
        setEditstudentId(student._id);
        setFormData({
            fullName: student.name,
            email: student.email,
            phone: student.mobile,
            password: student.password,
            confirmPassword:student.password,
            gender: student.gender
        });
    }

    return (
        <div className="student-registration-container">
        <div className="student-registration-form">
        <h2> StudentRegistration</h2>
        <div className="item">
            <label htmlFor="fullName" >Full Name</label>
            <input type="text" name="fullName" id="fullName" value={getFormData.fullName} onChange={handelInput} />
            {getError.fullName && <p className="error">{getError.fullName}</p>}
        </div>
        <div className="item">
            <label htmlFor="email">Email</label>
            <input type="email" name="email" id="email" value={getFormData.email} onChange={handelInput} />

            {getError.email && <p className="error">{getError.email}</p>}
        </div>
        <div className="item">
            <label htmlFor="phone">Phone</label>
            <input type="text" name="phone" id="phone" value={getFormData.phone} onChange={handelInput} />
            {getError.phone && <p className="error">{getError.phone}</p>}
        </div>
        <div className="item">
            <label htmlFor="password">Password</label>
            <input type="password" name="password" id="password" value={getFormData.password} onChange={handelInput} />
            {getError.password && <p className="error">{getError.password}</p>}
        </div>
        <div className="item">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input type="password" name="confirmPassword" id="confirmPassword" value={getFormData.confirmPassword} onChange={handelInput} />
            {getError.confirmPassword && <p className="error">{getError.confirmPassword}</p>}
        </div>
        <div className="item">
        <label htmlFor="gender">Gender</label>
        <select name="gender" id="gender" value={getFormData.gender} onChange={handelInput}>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
        </select>
        </div>
        <button type="submit" className="re-btn" onClick={getEditstudentId ? updateData : SubmitData}>{getEditstudentId ? 'Update' : 'Register'}
        {/* <button type="submit" className="re-btn" onClick={getEditstudentId ? updateData:SubmitData }>{getEditstudentId ? 'Update' : 'Register'}</button> */}
        {/* <button type="submit" className="re-btn" onClick={SubmitData }>{getEditstudentId ? 'Update' :'Register'}</button> */}
        </button>
        </div>
        <div className="student-registration-table">
        <h3>Registered  Student ({getsubmitFormData.length}) </h3>
        {getsubmitFormData.length === 0 && <p>No Students registered yet.</p>}
        {getsubmitFormData.length > 0 && (
            <table className="student-table">
            <thead>
                <tr>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Gender</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {getsubmitFormData.map((student, index) =>(
                    <tr key={index}>
                        <td>{student.name}</td>
                        <td>{student.email}</td>
                        <td>{student.mobile}</td>
                        <td>{student.gender}</td>

                        <td>
                            <button className="re-btn font-btn edit-btn" onClick={()=> editstudent(student)}>Edit</button>
                            &nbsp;
                            <button className="re-btn font-btn delete-btn" onClick={()=> deletestudent(student._id)}>Delete</button>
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





export default StudentRegistration;
