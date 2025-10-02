import React, { useState } from "react";
import { View, Text, Button, TextInput, StyleSheet, ActivityIndicator} from "react-native";

export default function Cep(){
    const [cep, setCep] = useState('');
    const [endereco, setEndereco] = useState({
        logradouro: '',
        bairro: '',
        localidade: '',
        uf: ''
    });
    const [loading, setLoading] = useState(false);
    const [erro, setErro] = useState(null);

    

    async function verificarCep() {
        setErro(null);
        setLoading(true);
        setEndereco({});
         if(cep.length !== 8){
            setErro('O CEP deve conter 8 dígitos numéricos.');
            setLoading(false);
            return
         }

        try {
            const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            const data = await res.json();
            if(data.erro){
                setErro('Cep não encontrado...');
            }else{
                setEndereco({
                    logradouro: data.logradouro,
                    bairro: data.bairro,
                    localidade: data.localidade,
                    uf: data.uf
                });
            }
          
        } catch (error) {
            setErro('Erro ao comunicar com a API.');
        } finally{
             setLoading(false);
        }
        
    }
    return(
        <View style={styles.container}>

            <Text style={styles.title}>Buscar Cep</Text>
            <TextInput
            placeholder="00000000"
            value={cep}
            onChangeText={setCep}
            keyboardType="numeric"
            maxLength={8}
            style={styles.input}
            ></TextInput>
            <Button 
            title="Buscar Endereço"
            onPress={verificarCep}
            ></Button>
            {loading === true && (<ActivityIndicator size="large"/>)}
            {erro !== null && (
                <View style={styles.container}>
                <Text>Erro: {erro}</Text> 
                </View>)}
            {!loading && !erro &&(
                <View style={styles.resultContainer}>
                    <Text style={styles.label}>Rua:</Text>
                    <Text style={styles.value}>{endereco.logradouro || 'Não informado'}</Text>
                    <Text style={styles.label}>Bairro:</Text>
                    <Text style={styles.value}>{endereco.bairro || 'Não informado'}</Text>
                    <Text style={styles.label}>Cidade/UF:</Text>
                    <Text style={styles.value}>{endereco.localidade || 'Não informado'} / {endereco.uf || 'Não informado'}</Text>
                </View>
            )} 
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginVertical: 10,
        width: 250,
        textAlign: 'center',
        borderRadius: 5,
    },
    resultContainer: {
        marginTop: 30,
        padding: 15,
        borderWidth: 1,
        borderColor: '#007AFF', 
        borderRadius: 8,
        width: '100%',
        maxWidth: 300,
    },
    label: {
        fontWeight: 'bold',
        marginTop: 5,
        fontSize: 16,
    },
    value: {
        fontSize: 16,
        marginBottom: 5,
    }
});