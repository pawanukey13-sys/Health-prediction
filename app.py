from flask import Flask,request,jsonify,render_template
import pickle
import numpy as np
import pandas as pd
app = Flask(__name__)
# load model
heart_model = pickle.load(open("models/heart_model.pkl","rb"))
diabetes_model = pickle.load(open("models/diabetes_model.pkl","rb"))
liver_model = pickle.load(open("models/liver_model.pkl","rb"))
mental_model = pickle.load(open("models/mental_model.pkl","rb"))

@app.route("/")
def home():
    return render_template("index.html")
@app.route("/heart")
def heart_page():
    return render_template("heart.html")

@app.route("/diabetes")
def diabetes_page():
    return render_template("diabetes.html")

@app.route("/liver")
def liver_page():
    return render_template("liver.html")

@app.route("/mental")
def mental_page():
    return render_template("mental.html")

@app.route("/predict_heart",methods = ["POST"])
def predict_heart():
    data = request.json
    print("Received data:",data)
    #input validation
    if data["age"] <=0:
        return jsonify({"error":"Invalid age"})
    
    if data["chol"] <= 0:
        return jsonify({"error":"Cholesterol must be positive"})
    heart_columns = [
         "age","sex","cp","trestbps","chol","fbs",
        "restecg","thalch","exang","oldpeak","slope","ca","thal"
     ]
    input_df = pd.DataFrame([data])[heart_columns]
    print("Input dataframe:\n", input_df)

    prediction = heart_model.predict(input_df)
    probablity = heart_model.predict_proba(input_df)
    confidance = probablity[0][1]*100
    if(prediction [0] == 1):
        result = "Heart Disease Detected"
    else:
        result = "No Heart Disease Detected"    
    return jsonify({"prediction": result,
                    "probablity": round(confidance,2)})

@app.route("/predict_diabetes",methods=["POST"])
def predict_diabetes():
    data = request.json
    if data["BMI"]<18.5 or data["BMI"]>40.0:
        return jsonify({"error":"Invalid BMI index!"})
    
    Diabetes_columns = ["Pregnancies","Glucose","BloodPressure","SkinThickness","Insulin",
                        "BMI","DiabetesPedigreeFunction","Age"]
    
    input_data = {
        "Pregnancies":data["Pregnancies"],
        "Glucose": data["Glucose"],
        "BloodPressure":data["BloodPressure"],
        "SkinThickness":data["SkinThickness"],
        "Insulin":data["Insulin"],
        "BMI":data["BMI"],
        "DiabetesPedigreeFunction":data["DiabetesPedigreeFunction"],
        "Age":data["Diabetes_Age"]
    }
    input_df = pd.DataFrame([input_data])[Diabetes_columns]

    #features = np.array(features).reshape(1,-1)
    prediction = diabetes_model.predict(input_df)
    probablity = diabetes_model.predict_proba(input_df)
    confidance = probablity[0][1]*100
    if(prediction [0] == 1):
        result = "Diabetes Disease Detected"
    else:
        result = "No Diabetes Disease Detected"    
    return jsonify({"prediction": result,
                    "probablity": round(confidance,2)})

@app.route("/predict_liver_disease",methods=["POST"])
def predict_liver_disease():
    data = request.json
    if data["liver_Age"]<=0:
        return jsonify({"Error" : "Invalid age"})
    
    liver_columns = ["Age","Gender","Total_Bilirubin","Direct_Bilirubin","Alkaline_Phosphotase",
                     "Alamine_Aminotransferase","Aspartate_Aminotransferase","Total_Protiens",
                     "Albumin","Albumin_and_Globulin_Ratio"]
    input_data = {
        "Age": data["liver_Age"],
        "Gender": data["Gender"],
        "Total_Bilirubin": data["Total_Bilirubin"],
        "Direct_Bilirubin": data["Direct_Bilirubin"],
        "Alkaline_Phosphotase": data["Alkaline_Phosphotase"],
        "Alamine_Aminotransferase": data["Alamine_Aminotransferase"],
        "Aspartate_Aminotransferase": data["Aspartate_Aminotransferase"],
        "Total_Protiens": data["Total_Protiens"],
        "Albumin": data["Albumin"],
        "Albumin_and_Globulin_Ratio": data["Albumin_and_Globulin_Ratio"]
    }
    input_df = pd.DataFrame([input_data])[liver_columns]
    #features = np.array(features).reshape(1,-1)
    prediction = liver_model.predict(input_df)
    probablity = liver_model.predict_proba(input_df)
    confidance = probablity[0][1]*100
    if(prediction [0] == 1):
        result = "Liver Disease Detected"
    else:
        result = "No Liver Disease Detected"    
    return jsonify({"prediction": result,"probablity":round(confidance,2)})

@app.route("/predict_mental_disease",methods=["POST"])
def mental_disease():
    data = request.json
    if data["mental_Age"] <=0:
        return jsonify({"error":"Invalid age"})
    
    input_data = {
        "Choose your gender": data["gender"],
        "Age": data["mental_Age"],
        "What is your course?": data["course"],
        "Your current year of Study": int(data["year"]),
        "What is your CGPA?": data["CGPA"],
        "Marital status": data["Marital_status"],
        "Do you have Anxiety?": data["Anxiety"],
        "Did you seek any specialist for a treatment?": data["treatment"]
    }
    input_df = pd.DataFrame([input_data])
    #features = np.array(features).reshape(1,-1)
    prediction = mental_model.predict(input_df)
    probablity = mental_model.predict_proba(input_df)
    confidance = probablity[0][1]*100
    if(prediction [0] == 1):
        result = "Mental Disease Detected"
    else:
        result = "No Mental Disease Detected"    
    return jsonify({"prediction": result,
                    "probablity":round(confidance,2)})
if __name__ == "__main__":
    app.run(debug=True)
