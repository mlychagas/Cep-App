import React, { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator, TextInput, Image } from "react-native";

export default function Cep(){
    const [cep, setCep] = useState([]);
    const [endereco, setEndereco] = useState({
        rua: '',
        bairro: '',
        cidade: '',
        uf: ''
    });

    useEffect(() => {
        async function load(){
            try {
                const res = await fetch(`https://viacep.com.br/ws/${cep}/json/?callback=meu_callback`)
                const data = await res.json();
                setEndereco({
                    rua: data.rua,
                    bairro: data.bairro,
                    cidade: data.cidade,
                    uf: data.uf
                })

            } catch (error) {
                console.error(error);
            }
        }
    }, [])

    return(
        <View>
            <Text>Buscar Cep</Text>
            <TextInput
            placeholder="00000-000"
            value={cep}
            onChange={setCep}
            ></TextInput>
            
        </View>
    );
}