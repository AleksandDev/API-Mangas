# imagem
FROM node:20

# pasta dentro do container
WORKDIR /app

# copiar dependências
COPY package*.json ./

# instalar deps
RUN npm install

# copiar resto do projeto
COPY . .

# porta da API
EXPOSE 3000

# comando para rodar
CMD ["npm", "run", "dev"]