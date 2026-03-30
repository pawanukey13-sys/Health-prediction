console.log("js loader");
            function predictHeart(){
            console.log("Heart Prediction Triggered")

            let data = {
                age:parseFloat(document.getElementById("age").value),
                sex: (document.getElementById("sex").value),
                cp: (document.getElementById("cp").value),
                trestbps: Number(document.getElementById("trestbps").value),
                chol: Number(document.getElementById("chol").value),
                fbs: (document.getElementById("fbs").value),
                restecg: (document.getElementById("restecg").value),
                thalch: Number(document.getElementById("thalch").value),
                exang: (document.getElementById("exang").value),
                oldpeak:Number(document.getElementById("oldpeak").value),
                slope:(document.getElementById("slope").value),
                ca:(document.getElementById("ca").value),
                thal:(document.getElementById("thal").value)
            }
            fetch("/predict_heart",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(data)  
            })
            .then(response =>{
                if (!response.ok){
                    throw new Error("Server error")
                }
                return response.json()})
            
            .then(result=>{
                console.log(result)
                if(result.prediction !== undefined){
                document.getElementById("heart_result").innerText = "prediction: " +result.prediction+ "Probality:" +result.probablity +"%";
            }else{
                document.getElementById("heart_result").innerText = "prediction: " +result.error
                
            }
        })
        .catch(err =>{
            document.getElementById("heart_result").innerText = err.message
        })
        }
        
        function Diabetespredict(){
            let data = {
                Pregnancies: Number(document.getElementById("Pregnancies").value),
                Glucose:Number(document.getElementById("Glucose").value),
                BloodPressure:Number(document.getElementById("BloodPressure").value),
                SkinThickness:Number(document.getElementById("SkinThickness").value),
                Insulin:Number(document.getElementById("Insulin").value),
                BMI:Number(document.getElementById("BMI").value),
                DiabetesPedigreeFunction:Number(document.getElementById("DiabetesPedigreeFunction").value),
                Diabetes_Age:parseFloat(document.getElementById("Diabetes_Age").value)
            }
            fetch("/predict_diabetes",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(data)
            })
            .then(response=>{
                if(!response.ok){
                    throw new Error("Server error")
                }
                return  response.json()})
            .then(result=>{
                
                if(result.prediction !== undefined){
                document.getElementById("Diabetes_result").innerText = "prediction: " +result.prediction+ "Probality:" +result.probablity +"%";}
                else{
                    document.getElementById("Diabetes_result").innerText = "prediction: " +result.error
                }
            })
            .catch(err =>{
            document.getElementById("Diabetes_result").innerText = err.message
        })

            
        }
    function liverpredict(){
        let data = {
            liver_Age:parseFloat(document.getElementById("liver_Age").value),
            Gender:(document.getElementById("Gender").value),
            Total_Bilirubin:Number(document.getElementById("Total_Bilirubin").value),
            Direct_Bilirubin:Number(document.getElementById("Direct_Bilirubin").value),
            Alkaline_Phosphotase:Number(document.getElementById("Alkaline_Phosphotase").value),
            Alamine_Aminotransferase:Number(document.getElementById("Alamine_Aminotransferase").value),
            Aspartate_Aminotransferase:Number(document.getElementById("Aspartate_Aminotransferase").value),
            Total_Protiens:Number(document.getElementById("Total_Protiens").value),
            Albumin:Number(document.getElementById("Albumin").value),
            Albumin_and_Globulin_Ratio:Number(document.getElementById("Albumin_and_Globulin_Ratio").value)
        }
        fetch("/predict_liver_disease",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(data)
        })
        .then(response=>{
            if(!response.ok){
                throw new Error("Server error")
            }
            return response.json()})
        
        .then(result=>{
            if(result.prediction !== undefined){
            document.getElementById("liver_result").innerText = "prediction: " +result.prediction+ "Probality:" +result.probablity +"%";}
            else{
                document.getElementById("liver_result").innerText = "prediction:" + result.error
            }
        })
        .catch(err =>{
            document.getElementById("liver_result").innerText = err.message
        })
    }
    function mentalpredict(){
        let data = {
            gender:(document.getElementById("gender").value),
            mental_Age:parseFloat(document.getElementById("mental_Age").value),
            course:(document.getElementById("course").value),
            year:(document.getElementById("year").value),
            CGPA:(document.getElementById("CGPA").value),
            Marital_status:(document.getElementById("Marital_status").value),
            Anxiety:(document.getElementById("Anxiety").value),
            treatment:(document.getElementById("treatment").value),
            
        }
        fetch("/predict_mental_disease",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(data)
        })
        .then(response=>{
            if(!response.ok){
                throw new Error("Server error")
            }
           return response.json()})
        .then(result=>{
            if(result.prediction !== undefined){
            document.getElementById("mental_model").innerText = "prediction: " +result.prediction+ "Probablity:" +result.probablity +"%";}
            else{
                document.getElementById("mental_model").innerText = "prediction: "+result.error
            }
        })
        .catch(err =>{
            document.getElementById("mental_model").innerText = err.message
        })
    }

   