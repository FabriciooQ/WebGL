import { vertexShader31, fragShader3 } from "./shaders.js"
import { rand0toN } from "./util.js"




function init(){

    /*
     * INICIALIZACION
    */
    const canvas = document.querySelector("#canvas")
    canvas.width = 600
    canvas.height = 400

    const gl = canvas.getContext("webgl")
    if(!gl){
        console.log("gl no soportado")
        return
    }

    const vertex = createShader(gl, gl.VERTEX_SHADER, vertexShader31)
    const frag = createShader(gl, gl.FRAGMENT_SHADER , fragShader3)
    const program = createProgram(gl,vertex,frag)
    //le decimos a la gpu que programa va a ejecutar
    gl.useProgram(program)


    /*
    *CONFIGURACION DE RESOLUCIONES (PIXEL->CLIP->PIXEL)
    */   
    //pasamos el uniform de la resolucion al program para que el shader pueda convertir pixels a clipspace
    const resolutionUniformLocation = gl.getUniformLocation(program, "u_resolution")
    //seteamos la resolucion del canvas
    gl.uniform2f(resolutionUniformLocation, canvas.width, canvas.height)

    //para convertir el clip space de la gpu(de -1 a 1) a la resrolucion del canvas tenemos que pasarle el ancho y largo del canvas
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height)

    /*
     *POSICIONES DE PARAMETROS Y UNIFORMS DE SHADERS
    */
    //recuperamos parametros de posiciones
    const positionAttributeLocation = gl.getAttribLocation(program, "a_position") //recuperamos el parametro a_position de vertexShader para pasarle vertices como parametro
    const colorAttributeLocation = gl.getAttribLocation(program, "a_color") //recuperamos el parametro para pasarselo a la varying del frag shader
    

    /*
     * CONFIGURACION ARRAY BUFFER (COLORES) 
    */
    const colorBuffer = gl.createBuffer()
    const colors=[
     1.0,0.0,0.0, 1.0,
     0.0,1.0,0.0,1.0,
     0.0,0.0,1.0,1.0
    ]
    gl.bindBuffer(gl.ARRAY_BUFFER, colorBuffer)
    gl.enableVertexAttribArray(colorAttributeLocation)
    gl.vertexAttribPointer(
         colorAttributeLocation, 
         4,  //2 componentes por iteracion? 
         gl.FLOAT,   //los datos son 32bits floats 
         false,  //no queremos normalizar los datos 
         0,  // 0 = move forward size * sizeof(type) each iteration to get the next position
         0 // start at the beginning of the buffer
    )
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colors), gl.STATIC_DRAW)

    /*
     * CONFIGURACION ARRAY BUFFER (VERTICES) 
    */
    let positionBuffer = gl.createBuffer() //los atributos toman parametros desde los buffer asi que creamos un buffer
    //el ultimo parametro es para optimizar cosas de la gpu, si dibujamos algo que no va a cambiar mucho le pasamos static
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer) //ligamos el buffer creado al buffer de tipo ARRAY_BUFFER en la gpu
    //le decimos a webgl que atributo va a tomar los datos del array buffer de la gpu
    gl.enableVertexAttribArray(positionAttributeLocation)
    //le decimos a la gpu como va a leer los datos de ese buffer
    gl.vertexAttribPointer(
        positionAttributeLocation, 
        2,  //2 componentes por iteracion? 
        gl.FLOAT,   //los datos son 32bits floats 
        false,  //no queremos normalizar los datos 
        0,  // 0 = move forward size * sizeof(type) each iteration to get the next position
        0 // start at the beginning of the buffer
    )

    

    /*
     * DIBUJO 
    */
    //Borramos el canvas borrando el buffer de color 
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    const positions = [
        100,100,
        500,100,
        300,350
    ]

    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW)

    //le decimos a webgl que ejecute nuestro programa
    const primitiveType = gl.TRIANGLES //con que formas va a tratar de dibujar las cosas mas grandes la gpu (por ej, un cuadrado son 2 triangulos)
    const offset = 0    //en que posicion del buffer comienza a leer?
    const count = positions.length //cuantas veces se van a ejecutar los shader
    gl.drawArrays(primitiveType, offset,count)    
    

    //Dibujamos 100 rectangulos random (aca usamos la 2da version de shaders)
  /*   const maxWidth = canvas.width
    const maxHeight = canvas.height
    console.log(rand0toN(maxWidth), rand0toN(maxHeight))
    for(let i=0; i<10; i++){
        //vertices
        const x = rand0toN(maxWidth, true)
        const y = rand0toN(maxHeight, true)
        const width = rand0toN(maxWidth/2, true)
        const height = rand0toN(maxHeight/2,true )
        console.log("rectangle:", x ,y, width, height)
        const positions = drawRectangle(x,y,width,height)
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW) //copia los datos de positions al ARRAY_BUFFER de la gpu, en este caso a nuestro position Buffer porque antes ligamos este al ARRAY_BUFFER
        //color
        const red = rand0toN(1, false)
        const green = rand0toN(1, false)
        const blue = rand0toN(1, false)
        console.log("color:", red, green, blue)
        gl.uniform4f(colorUniformLocation, red, green, blue ,1.0)
        
        //le decimos a webgl que ejecute nuestro programa
        const primitiveType = gl.TRIANGLES //con que formas va a tratar de dibujar las cosas mas grandes la gpu (por ej, un cuadrado son 2 triangulos)
        const offset = 0    //en que posicion del buffer comienza a leer?
        const count = positions.length/2 //cuantas veces se van a ejecutar los shader
        gl.drawArrays(primitiveType, offset,count)    
    
    } */


}

function createProgram(gl, vertexShader, fragShader){   //unimos el vertexShader y el fragmentShader para crear un programa
    const program = gl.createProgram()
    gl.attachShader(program, vertexShader)
    gl.attachShader(program, fragShader)
    gl.linkProgram(program)
    const succes = gl.getProgramParameter(program, gl.LINK_STATUS)
    if(succes){
        return program
    }else{
        console.log(new Error("Error al linkear el programa"), gl.getProgramInfoLog(program))
        gl.deleteProgram(program)
    }
}

function createShader(gl, type, source){    
    const shader = gl.createShader(type)
    gl.shaderSource(shader,source)
    gl.compileShader(shader)
    const succes = gl.getShaderParameter(shader, gl.COMPILE_STATUS)
    if(succes){
        return shader
    }else{
        if(type == gl.VERTEX_SHADER){
            console.log(new Error(`Error al compilar el ${type} shader`, gl.getShaderInfoLog(shader)))
        
        }
            
        gl.deleteShader(shader)
    }
}

function drawTriangle(x1,y1,x2,y2,x3,y3){
    return [
        x1,y1,
        x2,y2,
        x3,y3
    ]

}

function drawRectangle(x, y, width, height){

    const positions = [
        x, y,
        x+width,y,
        x, y-height,
        x, y-height,
        x+width, y-height,
        x+width,y
    ]


    return positions
}


window.addEventListener("DOMContentLoaded", init);