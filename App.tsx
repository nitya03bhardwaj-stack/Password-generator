import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View,TextInput } from 'react-native'
import React, { useState } from 'react'
import * as Yup from 'yup'
import { Formik } from 'formik'
import BouncyCheckbox from 'react-native-bouncy-checkbox'


const PasswordSchema = Yup.object().shape({
  passwordLength: Yup.number()
  .min(4,'Should be min of 4 charcters')
  .max(12,'Should be max of 12 charcaters')
  .required('Length is Required 🤦‍♀️')
  
})



export default function App() {
  const[Password ,setPassword]=useState('')
  const[IsGenrated,setIsGenrated]=useState(false)
  const[LowerCase,setLowercase]=useState(true)
  const[Uppercase,setUppercase]=useState(false)
  const[number,setnumber]=useState(false)
  const[Symbol, setSymbol]=useState(false)
  
  const GenratePass = (PasswordLength:number)=>{
    let charList='';
    const upperChar = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerChar = 'abcdefghijklmnopqrstuvwxyz';
    const num ='0123456789';
    const sym ='!@#$%%^&**()_+';

   if (Uppercase) {
    charList += upperChar;
   }
   if (LowerCase) {
    charList += lowerChar;
   }
   if (number) {
    charList += num
   }
   if(Symbol){
    charList += sym
   }
   const PassResult = CreatePass(charList,PasswordLength)
   setPassword(PassResult)
   setIsGenrated(true)


  }

  const CreatePass = (charcters:string,PasswordLength:number)=>{
    let result =''
    for (let i = 0; i < PasswordLength; i++) {
     const characterIndex = Math.round(Math.random()*charcters.length )//give the particular length of charcter asked by user we multiply it by char so that it return string
    result += charcters.charAt(characterIndex)//pick up char from string
  }
  return result;
    
  }

  const ResetPassState = () => {
    setPassword('');
    setIsGenrated(false);
    setLowercase(true);
    setUppercase(false);
    setnumber(false);
    setSymbol(false)
  }


  return (
   <ScrollView keyboardShouldPersistTaps='handled'>
    <SafeAreaView style ={styles.appContainer}>
      <View style={styles.formContainer}>
       <Text style={styles.title}>Password Genrator🔑</Text>
         <Formik
       initialValues={{passwordLength:""}}
       validationSchema={PasswordSchema}
       onSubmit={values => {
        GenratePass(+values.passwordLength)//+ convert it into num
       }}
     >
       {({
         values,
         errors,
         touched,
         handleChange,
         isValid,
         handleSubmit,
         handleReset,
         /* and other goodies */
       }) => (
         <>
         <View style={styles.inputWrapper}>
          <View style={styles.inputColumn}>
            <Text style={styles.heading}>Password Length</Text>
            {touched.passwordLength && errors.passwordLength &&(
              <Text style={styles.errorText}>
                {errors.passwordLength}
              </Text>
            )}
         
          </View>
           <TextInput
           style={styles.inputStyle}
           value={values.passwordLength}
           onChangeText={handleChange('passwordLength')}
           placeholder='Ex.5'
          keyboardType='numeric'
          />
         </View>
         <View style={styles.inputWrapper}>
          <Text style={styles.heading}>Include lowercase</Text>
          <BouncyCheckbox
          disableBuiltInState
          isChecked={LowerCase}
          onPress={()=>setLowercase(!LowerCase)}
          fillColor='#95aaed'
          />
         </View>
         <View style={styles.inputWrapper}>
          <Text style={styles.heading}>Include UpperCase</Text>
          <BouncyCheckbox
          disableBuiltInState
          isChecked={Uppercase}
          onPress={()=>setUppercase(!Uppercase)}
          fillColor='#95aaed'
          />
         </View>
         <View style={styles.inputWrapper}>
           <Text style={styles.heading}>Include Symbols</Text>
          <BouncyCheckbox
          disableBuiltInState
          isChecked={Symbol}
          onPress={()=>setSymbol(!Symbol)}
          fillColor='#95aaed'
          />
         </View>
         <View style={styles.inputWrapper}>
           <Text style={styles.heading}>Include Numbers</Text>
          <BouncyCheckbox
          disableBuiltInState
          isChecked={number}
          onPress={()=>setnumber(!number)}
          fillColor='#95aaed'
          />
         </View>

         <View style={styles.formActions}>
         <TouchableOpacity
         disabled={!isValid}
         style={styles.primaryBtn}
         onPress={handleSubmit}
         >
          <Text style={styles.primaryBtnTxt}>GENRATE🎰PASSWORD</Text>
          </TouchableOpacity>
         <TouchableOpacity
         style={styles.secondaryBtn}
         onPress={()=>{
          handleReset()
          ResetPassState()
         }}
         >
          <Text style={styles.secondaryBtnTxt}> RESET🎰 PASSWORD</Text>
          </TouchableOpacity>
         </View>
         </>
       )}
        </Formik>
        </View>
       {IsGenrated?(
        <View style={[styles.card,styles.cardElevated]}>
          <Text style={styles.subTitle}>Result:</Text>
          <Text style={styles.description}>Long Press To Copy</Text>
          <Text selectable={true} style={styles.generatedPassword}>{Password}</Text>
        </View>
       ):null}
    </SafeAreaView>
   </ScrollView>
  )
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    margin:40,
    marginTop:30
  },
  formContainer: {
    margin: 8,
    padding: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '600',
    marginBottom: 15,
    color:'#dfe4ed'
  },
  subTitle: {
    fontSize: 26,
    fontWeight: '600',
    marginBottom: 2,
  },
  description: {
    color: '#758283',
    marginBottom: 8,
  },
  heading: {
    fontSize: 15,
    color:'#dfe4ed'
  },
  inputWrapper: {
    marginBottom: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  inputColumn: {
    flexDirection: 'column',
  },
  inputStyle: {
    padding: 8,
    width: '30%',
    borderWidth: 1,
    borderRadius: 4,
    borderColor: '#16213e',
    color:'#ffffff'
    
  },
  errorText: {
    fontSize: 12,
    color: '#ff0d10',
  },
  formActions: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  primaryBtn: {
    width: 120,
    padding: 10,
    borderRadius: 8,
    marginHorizontal: 8,
    backgroundColor: '#5DA3FA',
    alignItems:'center',
    justifyContent:'center'
  },
  primaryBtnTxt: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '700',
  },
  secondaryBtn: {
    width: 120,
    padding: 10,
    borderRadius: 8,
    marginHorizontal: 8,
    backgroundColor: '#CAD5E2',
  },
  secondaryBtnTxt: {
    textAlign: 'center',
    fontWeight:'700'
  },
  card: {
    padding: 12,
    borderRadius: 6,
    marginHorizontal: 12,
  },
  cardElevated: {
    backgroundColor: '#ffffff',
    elevation: 1,
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowColor: '#333',
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  generatedPassword: {
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 12,
    color:'#000'
  },
})