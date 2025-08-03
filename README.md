## Pasos para correr e iniciar el proyecto
--

1. Instalar Node.js
2. Instalar npm - npm i
3. Conectar a la base de datos
 - Ir a Mongo DB
 - Crear un nuevo proyecto (Indicar nombre de proyecto)
 - Crear nombre de Cluster (dbUsers).
 - Guardar los datos que da al crear el proyecto (Username & Password )
    * (shermangnr)(MDg22hLVYwtxfb6l)
 - En el archivo .env del back poner las variables de entorno
    * MONGO_URI = pegar la cadena de conexion que brinda MongoDB
    mongodb+srv://shermangnr:MDg22hLVYwtxfb6l@dbusers.ywizrka.mongodb.net/?retryWrites=true&w=majority&appName=dbUsers
    * PORT = 3001
4. Instalar angular con el comando npm install -g @angular/cli en la carpeta del front
5. Verificar versiones de los paquetes instalador
- node -v
- npm -v
- ng version

6. Instalar Bootstrap 5 y sus iconos con los siguientes comandos:
    - npm i bootstrap@5.3.6
    - npm i bootstrap-icons
    - npm i cors
    - npm i ngx-toastr

7. Configurar la SECRET_KEY en el archivo .env (para configurar el Token de la sesion)

## Pasos para funcionalidades del proyecto
--

1. Correr el proyecto con npm run dev (Carpeta Back)
    - Si el proyecto arroja error de que no se puede conectar a la base de datos, revisar la IP de MongDB para que corra sobre esa IP.
2. Correr el proyecto con ng s (Carpeta Front)

3. Navegar a la ruta del localhost que se genera cuando se corre el proyecto en el Front
4. Hacer registro de un usuario en la vista de Register
5. Loguearse con el usuario registrado

## Pasos para las pruebas con jest

1. Instalar las librerias de Jest y Supertest en la carpeta del back con el siguiente comando:
    - npm i -D jest supertest mongodb-memory-server
2. Crear un archivo en la raiz del proyecto del back con el nombre jest.config.js y dentro de ese archivo copiar la siguiente linea:
    - module.exports = { testEnvironment: 'node', roots:['__test__'], moduleFileExtensions: ['js', 'json'], coveragePathIgnorePatterns: ['/node_modules/', '/bin/'], };
3. Crear una carpeta en la raiz del proyecto (carpeta Back) que se llama __test__
4. Dentro de la carpeta crear un archivo llamado mongo-handler.js
