import React, {useState} from 'react';

function ProductForm (){
const [nombre, setNombre] = useState('');
const [precio, setPrecio] = useState('');
const [categoria, setCategoria] = useState('');
const [descripcion, setDescripcion] = useState('');
const [stock, setStock] = useState('');
const [imagen, setImagen] = useState(null);
const [visualizacion, setVisualizacion] = useState('');
const [errores, setErrores] = useState({});
const [productos, setProductos] = useState([]);

const validarFormulario = () =>{

    let nuevosErrores = {};

    if (nombre.trim()=== ''){
        nuevosErrores.nombre = 'El nombre es obligatorio';
    } if (precio === '') {
        
      nuevosErrores.precio = 'El precio es obligatorio';
    } else if (precio <= 0) {
      nuevosErrores.precio = 'El precio debe ser mayor a 0';
    }
    
    if (descripcion.trim() === '') {
      nuevosErrores.descripcion ='La descripción es obligatoria';
    }
    if (categoria === '') {
      nuevosErrores.categoria = 'Debe seleccionar una categoría';
    }
    if (stock === '') {
        nuevosErrores.stock = 'El stock es obligatorio';
    }
    else if (stock < 0) {
        nuevosErrores.stock = 'El stock debe ser mayor o igual a 0';
    }
    if (!imagen) {
      nuevosErrores.imagen = 'Debe seleccionar una imagen';
    }

    setErrores(nuevosErrores);

    return Object.keys(nuevosErrores).length === 0;

};

const verImagen = (e) => {

    const archivo = e.target.files[0];

    if (!archivo) return;

    if (archivo.size > 2 * 1024 * 1024) {

        alert(
            'La imagen supera el tamaño permitido de 2MB'
        );

        return;
    }

    setImagen(archivo);

    setVisualizacion(
        URL.createObjectURL(archivo)
    );
};


const guardarProducto = (e)=> {

    e.preventDefault();
if (validarFormulario ()){
    const nuevoProducto =
    {
        nombre,
        descripcion,
        precio,
        categoria,
        stock,
        visualizacion
    };
    setProductos([...productos,nuevoProducto]);
    setNombre('');
    setPrecio('');
    setCategoria('');
    setDescripcion('');
    setStock('');
    setImagen(null);
    setVisualizacion('');
    setErrores({});


    }

};

const eliminarProducto = (index) => {

    const confirmar = window.confirm(
        '¿Desea eliminar este producto?'
    );

    if (confirmar) {

        const nuevosProductos =
            productos.filter(
                (_, i) => i !== index
            );

        setProductos(nuevosProductos);
    }
};


return (
<div className='contenedor'>

<h1>TechZone-Store</h1>
<p className="subtitulo">Encuentra los mejores productos tecnológicos</p>
<form onSubmit={guardarProducto}>
    <label>Nombre del producto</label>
    <input type='text' 
    value={nombre} 
    onChange={(e)=> setNombre(e.target.value)}>
    </input>
    {errores.nombre && <p className='error'>{errores.nombre}</p>}

    <label>Descripción</label>

    <textarea
    value={descripcion}
    onChange={(e)=> setDescripcion(e.target.value)}
    ></textarea>

    {errores.descripcion &&
    <p className='error'>
        {errores.descripcion}
    </p>
    }

    <label>Precio</label>
    <input type='number' value={precio}
    onChange={(e)=> setPrecio(e.target.value)}>
    </input>


    <label>Categoría</label>
    <select value={categoria}
    onChange={(e)=> setCategoria (e.target.value)}>
        <option value="">Seleccione una categoría</option>
        <option value="Notebook">Notebook</option>
        <option value="MotherBoard">MotherBoard</option>
        <option value="Tarjeta gráfica">Tarjeta Gráfica</option>
        <option value="Memoria RAM">Memoria RAM</option>
        <option value="Almacenamiento">Almacenamiento</option>
        <option value="Periféricos">Periféricos</option>
        <option value="Monitores">Monitores</option>
    </select>

    {errores.categoria && <p className='error'>{errores.categoria}</p>}

    <label>Stock</label>

    <input type="number"  value={stock}  onChange={(e)=> setStock(e.target.value)}/>
    {errores.stock && <p className='error'> {errores.stock} </p>}

{/* Agregar label de imagen */}

<label>Imagen de los productos</label>
<input type="file"
accept='image/*'
onChange={verImagen}></input>

{errores.imagen && <p className='error'>{errores.imagen}</p>}

{visualizacion && (
    <div>
        <h3>Vista Previa</h3>
        <img src={visualizacion} alt="visualizacion" className='visualizacion'></img>
    </div>
)}
<button type="submit">Guardar Producto</button>
</form>

<hr />
<h2>Productos registrados: {productos.length}</h2>
<div className='lista-productos'>
    {productos.map((productos, index)=>(
        <div className="card" key={index}>
            <img src={productos.visualizacion} 
            alt={productos.nombre}>
            </img>
        <h3>{productos.nombre}</h3>
        <p>{productos.descripcion}</p>
        <p>Precio: ${productos.precio}</p>
        <p>Categoria: {productos.categoria}</p>
        <p>Stock: {productos.stock} unidades</p>
        <button onClick={() => eliminarProducto(index)}> Eliminar</button>
        </div>
    ))}
        </div>

    </div>
    );
}
export default ProductForm