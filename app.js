const baseDeDatosCloud = [
    { nombre: "Amazon EC2", tipo: "IaaS", estado: "Activo", costo: 35.00 },
    { nombre: "Google Drive Enterprise", tipo: "SaaS", estado: "Activo", costo: 12.50 },
    { nombre: "Heroku App Server", tipo: "PaaS", estado: "Inactivo", costo: 0.00 },
    { nombre: "Azure Virtual Machines", tipo: "IaaS", estado: "Activo", costo: 40.00 }
];

const mostrarservicios=()=>{
    const panelDeServicios=document.getElementById("contenedor-servicios");

    panelDeServicios.innerHTML="";

    baseDeDatosCloud.forEach(elemento=>{
        let Estado;
        if(elemento.estado==="Activo"){
            Estado="activo";
        }
        else
        {
            Estado="inactivo";
        }

        const card=`
        <div class="card">
            <h3>${elemento.nombre}</h3>
            <p class="tipo">${elemento.tipo}</p>
            <p>Estado: <span class="${Estado}">${elemento.estado}</span></p>
            <p>Costo mensual:$${elemento.costo}</p> 
        </div>
        `;

        panelDeServicios.innerHTML+=card;
    
    });
};