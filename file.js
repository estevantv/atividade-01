import express from 'express';
import { Server } from 'http';

conts host = '0.0.0.0';
const porta= 3000; 

const app= express();

server.get('/tabuada', (requisicao, resposta) => {
    const idade = parseInt(requisicao.query.idade);
    const salario_base = parseFloat(requisicao.query.salario_base);
    const sexo = parse(requisicao.query.sexo);
    const anoContratacao = parseInt(requisicao.query.anoContratacao);
    const matricula = parseInt(requisicao.query.matricula);
        var salario_f = parseInt(requisicao.query.salario_f);
    if (!idade || !salario_base || sexo || anoContratacao || matricula) {
        resposta.send(`
            <DOCTYPE html>
            <html lang="pt-br">
            <head>
                <meta charset="UTF-8">
                <meta http-equiv="X-UA-Compatible" content="IE=edge">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Reajuste de saláriop</title>
            </head>
            <body>
                <h1>Reajuste de salário</h1>
                <h2>Informe as informações na URL (Link acima)</h2>
                <h3>Exemplo:  http://localhost:3000/?idade=18&sexo=F&salario_base=1700&anoContratacao=2014&matricula=12345</h3>
            </body>
            </html>`);
    }
       else if (idade<17 || salario_base<1 || anoContratacao<1960 || matricula<1) {
        resposta.send(`
            <DOCTYPE html>
            <html lang="pt-br">
            <head>
                <meta charset="UTF-8">
                <meta http-equiv="X-UA-Compatible" content="IE=edge">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Reajuste de saláriop</title>
            </head>
            <body>
                <h1>Reajuste de salário</h1>
                <h2>ERROR: Informação inválida na URL</h2>
                <h3>Exemplo:  http://localhost:3000/?idade=18&sexo=F&salario_base=1700&anoContratacao=2014&matricula=12345</h3>
            </body>
            </html>`);
    }
    else if{
        resposta.setHeader('Content-Type', 'text/html');
        
        resposta.write(`<DOCTYPE html>
            <html lang="pt-br">
            <head>
                <meta charset="UTF-8">
                <meta http-equiv="X-UA-Compatible" content="IE=edge">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Reajuste de salário</title>
            </head>
            <body>
                <h1>Reajuste do salário ${salario_base} foi transformado em ${sequencia}</h1>
                <ul>`); 

    if(idade<40){
                if(sexo=='M'  sexo=='m'){
                    if(anoContratacao<=10){
                        salario_f=salario_base*0.1 + salario_base - 10;

                    }else{
                        salario_f=salario_base*0.1 + salario_base + 17;
                    }
                }else if(sexo=='F'  sexo=='f'){
                    if(anoContratacao<=10){
   salario_f=salario_base*0.1 + salario_base - 11;
                    }else{
   salario_f=salario_base*0.1 + salario_base + 16;
                    }
                }

            }
            
        
        if(70>idade>40){
                if(sexo=='M'  sexo=='m'){
                    if(anoContratacao<=10){
   salario_f=salario_base*0.1 + salario_base - 5;
                    }else{
   salario_f=salario_base*0.1 + salario_base + 15;
                    }
                }else if(sexo=='F'  sexo=='f'){
                    if(anoContratacao<=10){
   salario_f=salario_base*0.1 + salario_base - 7;
                    }else{
   salario_f=salario_base*0.1 + salario_base + 14;
                    }
                }

                    if(idade<69){
                if(sexo=='M'  sexo=='m'){
                    if(anoContratacao<=10){
   salario_f=salario_base*0.1 + salario_base - 15;
                    }else{
   salario_f=salario_base*0.1 + salario_base + 13;
                    }
                }else if(sexo=='F'  sexo=='f'){
                    if(anoContratacao<=10){
   salario_f=salario_base*0.1 + salario_base - 17;
                    }else{
   salario_f=salario_base*0.1 + salario_base + 12;
                    }
                }
        resposta.write(`
                </ul>
            </body>
            </html>
        `);

        resposta.end();

    }
});


