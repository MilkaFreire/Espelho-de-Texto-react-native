import React, {useState} from "react";
import {Text, View, TextInput, TouchableOpacity, Alert} from "react-native";
import {globalStyles} from'../styles/globalStyles' 

export default function Formulario(){
    const [nome, setNome] = useState('');

    const[nomeError, setNomeError] = useState('');

    

    const validateForm =()=> {
        let isValid = true;

        if(!nome.trim()){
            setNomeError("Nome é obrigatorio");
            isValid = false;
        }else{
            setNomeError("");
        }
            setNomeError("")
    }

    const handleSubmit = () => {
        if(validateForm()){
            const dados ={nome};
            console.log("Dados do formulario validos", dados);
            Alert.alert("Sucesso", "Formulario sucesso");
            alert("Sucesso!!!!");

            // Reset form
            setNome("");

        }else{
            Alert.alert("Erro", "Formulario Erro");
            alert("Algum campo vazio!!!!");

        }
    };

    return(
        <View style={globalStyles.container}>
            <View style={globalStyles.scrollContent}>
                <Text style ={globalStyles.title}>Formulario</Text>

                <View style={globalStyles.inputContainer}>
                    <TextInput 
                        style={[globalStyles.input, nomeError && globalStyles.inputError]}
                        placeholder="Nome completo"
                        value={nome}
                        onChangeText={setNome}
                        ></TextInput>
                        {nomeError ?<Text style ={globalStyles.errorText}>{nomeError}</Text>: null }
                        

                        
                </View>
                <TouchableOpacity style={globalStyles.button}onPress={handleSubmit}>
                    <Text style ={globalStyles.buttonText}>Enviar</Text>


                </TouchableOpacity>
            </View>

        </View>
    )

}