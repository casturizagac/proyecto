document.addEventListener('DOMContentLoaded', function() {
    initValidacionFormularios();
    initFormTrabajo();
    initFormContacto();
    initAnimaciones();
});

function initValidacionFormularios() {
    const forms = document.querySelectorAll('.needs-validation');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        });
    });
}

function initFormTrabajo() {
    const formTrabajo = document.getElementById('formTrabajo');
    
    if (formTrabajo) {
        formTrabajo.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nombre = document.getElementById('nombreTrabajo').value;
            const sector = document.getElementById('sectorTrabajo').value;
            const salario = document.getElementById('salarioTrabajo').value;
            
            if (!nombre || !sector || !salario) {
                alert('Por favor completa todos los campos');
                return;
            }
            agregarFilaTabla(nombre, sector, salario);
            
            formTrabajo.reset();
            
            const modalAgregar = bootstrap.Modal.getInstance(document.getElementById('modalAgregar'));
            modalAgregar.hide();

            mostrarNotificacion('✅ Profesión agregada correctamente', 'success');
        });
    }
}

function agregarFilaTabla(nombre, sector, salario) {
    const tabla = document.getElementById('tablaTrabajo');
    
    if (!tabla) return;
    
    const fila = document.createElement('tr');
    fila.innerHTML = `
        <td><strong>${nombre}</strong></td>
        <td>${sector}</td>
        <td><span class="badge bg-info">Media</span></td>
        <td>${salario}</td>
        <td>
            <small class="text-muted">A definir</small>
            <button class="btn btn-sm btn-danger ms-2" onclick="eliminarFila(this)">Eliminar</button>
        </td>
    `;
    
    tabla.appendChild(fila);
}

function eliminarFila(boton) {
    boton.closest('tr').remove();
    mostrarNotificacion('❌ Profesión eliminada', 'warning');
}

function initFormContacto() {
    const formContacto = document.getElementById('formContacto');
    
    if (formContacto) {
        formContacto.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!formContacto.checkValidity()) {
                formContacto.classList.add('was-validated');
                return;
            }
            
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const asunto = document.getElementById('asunto').value;
            
            if (!validarEmail(email)) {
                alert('Email no válido');
                return;
            }

            console.log({
                nombre: nombre,
                email: email,
                asunto: asunto,
                fecha: new Date().toLocaleString()
            });

            formContacto.reset();
            formContacto.classList.remove('was-validated');
            
            mostrarNotificacion('📧 ¡Mensaje enviado! Nos pondremos en contacto pronto.', 'success');
            
            scrollSuave(0, 800);
        });
    }
}

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function mostrarNotificacion(mensaje, tipo = 'info') {

    const notificacion = document.createElement('div');
    notificacion.className = `alert alert-${tipo} alert-dismissible fade show fixed-top mt-3`;
    notificacion.style.zIndex = '9999';
    notificacion.style.width = '90%';
    notificacion.style.margin = '1rem auto';
    notificacion.style.maxWidth = '500px';
    notificacion.style.left = '50%';
    notificacion.style.transform = 'translateX(-50%)';
    notificacion.innerHTML = `
        ${mensaje}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        notificacion.remove();
    }, 4000);
}

function initAnimaciones() {

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    document.querySelectorAll('.card, .about-card, .team-card, .feature-box').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

function scrollSuave(destino, duracion = 1000) {
    const inicio = window.scrollY;
    const distancia = destino - inicio;
    const velocidad = distancia / (duracion / 16.67);
    
    let posicion = inicio;
    
    const animar = () => {
        posicion += velocidad;
        
        if ((velocidad > 0 && posicion >= destino) || (velocidad < 0 && posicion <= destino)) {
            window.scrollTo(0, destino);
            return;
        }
        
        window.scrollTo(0, posicion);
        requestAnimationFrame(animar);
    };
    
    animar();
}

function contarCaracteres(elemento, maximo = 500) {
    const cantidad = elemento.value.length;
    console.log(`${cantidad}/${maximo} caracteres`);
    
    if (cantidad > maximo) {
        elemento.value = elemento.value.substring(0, maximo);
    }
}

function buscarEnTabla(termino) {
    const tabla = document.getElementById('tablaTrabajo');
    
    if (!tabla) return;
    
    const filas = tabla.querySelectorAll('tr');
    
    filas.forEach(fila => {
        const texto = fila.textContent.toLowerCase();
        fila.style.display = texto.includes(termino.toLowerCase()) ? '' : 'none';
    });
}

function formatearMoneda(valor) {
    return new Intl.NumberFormat('es-BO', {
        style: 'currency',
        currency: 'BOB'
    }).format(valor);
}

document.addEventListener('keydown', function(e) {
    
    if (e.ctrlKey && e.key === 'd') {
        document.body.style.filter = document.body.style.filter === 'invert(1)' ? 'invert(0)' : 'invert(1)';
    }
});

const trabajosEjemplo = [
    {
        nombre: 'Ingeniero de IA',
        sector: 'Tecnología',
        demanda: 'Muy Alta',
        salario: '$80,000 - $150,000'
    },
    {
        nombre: 'Especialista en Datos',
        sector: 'Big Data',
        demanda: 'Muy Alta',
        salario: '$70,000 - $130,000'
    },
    {
        nombre: 'Especialista en Ciberseguridad',
        sector: 'Seguridad',
        demanda: 'Muy Alta',
        salario: '$85,000 - $160,000'
    }
];

function cargarTrabajosAjax() {
   
    console.log('Cargando trabajos...');
    
    setTimeout(() => {
        const tabla = document.getElementById('tablaTrabajo');
        
        if (tabla) {
            trabajosEjemplo.forEach(trabajo => {
                agregarFilaTabla(trabajo.nombre, trabajo.sector, trabajo.salario);
            });
        }
    }, 500);
}

window.addEventListener('load', function() {
    console.log('✅ Página completamente cargada');
});