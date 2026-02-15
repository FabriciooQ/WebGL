/*
    *1ERA VERSION 
*/
//vertexShader mas simple posible, (los vertices pasados tienen que estar entre -1 y 1)
export const simpleVertexShader = `
attribute vec4 a_position;

void main(){
    gl_Position = a_position;
}
`
//fragment shader mas simple posible, devuelve todo del mismo color
const simpleFragmentShader = `
precision mediump float;

void main(){
    gl_FragColor = vec4(1.0, 0.0, 0.5, 1.0);
}
`

/*
    *2DA VERSION 
*/
//vertesShader 2d that convert pixels toClipSpace
export const vertexInPixels = ` 
    attribute vec2 a_position; 
    uniform vec2 u_resolution;
 
    void main() {
        // convert the position from pixels to 0.0 to 1.0
        vec2 zeroToOne = a_position / u_resolution;
 
        // convert from 0->1 to 0->2
        vec2 zeroToTwo = zeroToOne * 2.0;
 
        // convert from 0->2 to -1->+1 (clip space)
        vec2 clipSpace = zeroToTwo - 1.0;
 
        gl_Position = vec4(clipSpace, 0, 1);
    }`

//fragment shader con color por parametro
export const fragWithColor = `
    precision mediump float;
 
    uniform vec4 u_color;
 
    void main() {
        gl_FragColor = u_color;
    }`

/*
    *3ERA VERSION 
*/
//vertesShader 2d that set a variying for fragShader
export const vertexShader3= ` 
    attribute vec2 a_position; 
    uniform vec2 u_resolution;

    varying vec4 v_color;
 
    void main() {
        // convert the position from pixels to 0.0 to 1.0
        vec2 zeroToOne = a_position / u_resolution;
 
        // convert from 0->1 to 0->2
        vec2 zeroToTwo = zeroToOne * 2.0;
 
        // convert from 0->2 to -1->+1 (clip space)
        vec2 clipSpace = zeroToTwo - 1.0;
 
        gl_Position = vec4(clipSpace, 0, 1);

        // Convert from clip space to color space.
        // Clip space goes -1.0 to +1.0
        // Color space goes from 0.0 to 1.0
        v_color = gl_Position * 0.5 + 0.5;
    }`


export const vertexShader31= ` 
    attribute vec2 a_position; 
    attribute vec4 a_color;

    uniform vec2 u_resolution;

    varying vec4 v_color;
 
    void main() {
        // convert the position from pixels to 0.0 to 1.0
        vec2 zeroToOne = a_position / u_resolution;
 
        // convert from 0->1 to 0->2
        vec2 zeroToTwo = zeroToOne * 2.0;
            
        // convert from 0->2 to -1->+1 (clip space)
        vec2 clipSpace = zeroToTwo - 1.0;
 
        gl_Position = vec4(clipSpace, 0, 1);

        // Copy the color from the attribute to the varying.
        v_color = a_color;
    }`


export const fragShader3 = `
    precision highp float;
    
    varying vec4 v_color;
    
    void main() {
        gl_FragColor = v_color;
    }
` 