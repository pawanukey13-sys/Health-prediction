import pandas as pd
import numpy as np
import pickle
from sklearn.metrics import classification_report
from sklearn.model_selection import train_test_split,cross_val_score
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score,mean_squared_error
from sklearn.preprocessing import LabelEncoder 
from sklearn.utils.class_weight import compute_class_weight   
from catboost import CatBoostClassifier,CatBoostRegressor

#Load mental health dataset
stu_df = pd.read_csv("E:\\project_healt_dataset\\Student Mental health.csv")

#Cleaning the data
stu_df = stu_df.drop(["Timestamp","Do you have Panic attack?"],axis =1)
#
#stu_df["Age"].fillna(stu_df["Age"].mean(),inplace = True)
#stu_df.isna().sum()
stu_df.rename(columns={"Do you have Depression?":"Depression"},inplace = True)
stu_df["Depression"] = stu_df["Depression"].map({"No" : 0,"Yes" : 1})
stu_df.tail() 
stu_df["Your current year of Study"] = (
    stu_df["Your current year of Study"]
    .str.extract(r'(\d)')
    .astype(int)
)
column_data = stu_df["Your current year of Study"].unique()
elements_list = column_data.tolist()

print(elements_list)

#traning the dataset
X_m = stu_df.drop(["Depression"],axis =1)
y_m = stu_df["Depression"]
cat_features = X_m.select_dtypes(include = ["object"]).columns.tolist()
X_train_m,X_test_m,y_train_m,y_test_m = train_test_split(X_m,y_m,test_size = 0.2,random_state = 42)
model_mental = CatBoostClassifier(
    iterations = 1200,
    depth = 7,
    learning_rate = 0.02,
    verbose = 200
)
model_mental.fit(X_train_m,y_train_m,cat_features = cat_features,eval_set = (X_test_m,y_test_m))
y_pred_m = model_mental.predict(X_test_m)
print("Accuracy:",accuracy_score(y_pred_m,y_test_m))

heart_df = pd.read_csv("E:\\project_healt_dataset\\heart_disease_uci.csv")
#heart_df["sex"] = heart_df["sex"].map({"Male" : 1,"Female":2})
heart_df = heart_df.drop(["id","dataset"],axis = 1)
#heart_df.head()
 #Filling missing values
heart_df["ca"]=heart_df["ca"].fillna(heart_df["ca"].median())
heart_df["thalch"]=heart_df["thalch"].fillna(heart_df["thalch"].median())
heart_df["chol"]=heart_df["chol"].fillna(heart_df["chol"].median())
heart_df["oldpeak"]=heart_df["oldpeak"].fillna(heart_df["oldpeak"].median())
heart_df["trestbps"]=heart_df["trestbps"].fillna(heart_df["trestbps"].median())
heart_df["fbs"]=heart_df["fbs"].fillna(heart_df["fbs"].median())
heart_df["exang"]=heart_df["exang"].fillna(heart_df["exang"].median())
heart_df["slope"]=heart_df["slope"].fillna(heart_df["slope"].mode()[0])
heart_df["thal"]=heart_df["thal"].fillna(heart_df["thal"].mode()[0])
heart_df["restecg"]=heart_df["restecg"].fillna(heart_df["restecg"].mode()[0])
#print(heart_df.dtypes)
#heart_df.head()
 #heart_df.info()
#heart_df.isna().sum()
column_data = heart_df["oldpeak"].unique()
elements_list = column_data.tolist()

print(elements_list)

#traning heart data
X_h = heart_df.drop("num",axis=1)
y_h = (heart_df["num"]>0).astype(int)
cat_features = X_h.select_dtypes(include = ["object","bool"]).columns.tolist()
cat_features = ['sex','cp','fbs','restecg','exang','slope','ca','thal']
for col in cat_features:
    X_h[col] = X_h[col].astype(str)
X_train_h,X_test_h,y_train_h,y_test_h = train_test_split(X_h,y_h,test_size = 0.2,random_state = 42,stratify = y_h)
model_heart = CatBoostClassifier(
    iterations = 2000,
    learning_rate = 0.01,
    depth = 8,
    loss_function = 'Logloss',
    eval_metric = "Accuracy",
    auto_class_weights = "Balanced",
    verbose = 300)
model_heart.fit(X_train_h,y_train_h,cat_features = cat_features,eval_set = (X_test_h,y_test_h))
y_pred_h = model_heart.predict(X_test_h)
print("Accuracy:",accuracy_score(y_test_h,y_pred_h))

#Load liver Dataset
liver_df = pd.read_csv("E:\\project_healt_dataset\\indian_liver_patient.csv")
#liver_df.head()
#perform encoding of gender
#liver_df["Gender"] = liver_df["Gender"].map({"Male" :1,"Female" : 2})
liver_df.tail()
print(liver_df)
# column_data = diabetes_df["Insulin"].unique()
# elements_list = column_data.tolist()

# print(elements_list)
liver_df["Dataset"] = liver_df["Dataset"].map({1: 1, 2: 0})
liver_df = liver_df.dropna()
X_li = liver_df.drop("Dataset",axis=1)
y_li = liver_df["Dataset"]
cat_features = ['Gender']
X_train_li,X_test_li,y_train_li,y_test_li = train_test_split(X_li,y_li,test_size = 0.2,random_state =42)
model_liver = CatBoostClassifier(
    iterations = 500,
    depth = 8,
    learning_rate = 0.05,
    verbose = 100
)
model_liver.fit(X_train_li,y_train_li,cat_features)
y_pred_li = model_liver.predict(X_test_li)
print("classes:",model_liver.classes_)
print("Accuracy :",accuracy_score(y_test_li,y_pred_li))
print("Accu:", classification_report(y_test_li,y_pred_li))

#load diabetes dataset
diabetes_df = pd.read_csv("E:\\project_healt_dataset\\diabetes.csv")
diabetes_df.head()
column_data = diabetes_df["DiabetesPedigreeFunction"].unique()
elements_list = column_data.tolist()

print(elements_list)

#Traning diabetes model
X_d = diabetes_df.drop("Outcome",axis = 1)
y_d = diabetes_df["Outcome"]
X_train_d,X_test_d,y_train_d,y_test_d = train_test_split(X_d,y_d,test_size = 0.2,random_state = 42)
model_diabetes = CatBoostClassifier(
    verbose = 0)
model_diabetes.fit(X_train_d,y_train_d)
y_pred_d = model_diabetes.predict(X_test_d)
print("Accuracy:",accuracy_score(y_test_d,y_pred_d))
print(classification_report(y_test_d,y_pred_d))

pickle.dump(model_heart,open("models/heart_model.pkl","wb"))
pickle.dump(model_liver,open("models/liver_model.pkl","wb"))
pickle.dump(model_diabetes,open("models/diabetes_model.pkl","wb"))
pickle.dump(model_mental,open("models/mental_model.pkl","wb"))
print("Model is trained")