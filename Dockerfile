# imagem
FROM node:20

# pasta dentro do container
WORKDIR /app

# copiar dependências
COPY package*.json ./

# instalar dependências
RUN npm ci --omit=dev

# copiar resto do projeto
COPY . .

# porta da API
EXPOSE 3000

# comando para iniciar a aplicação
CMD ["npm", "start"]