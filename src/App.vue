<script setup>
import { onMounted, reactive, ref } from 'vue'
import axios from 'axios'
import { validarTodo } from './utils/validaciones.js'
import MapaUsuarios from './components/MapaUsuarios.vue'

// ----- formulario -----
const form = reactive({
  nombre: '',
  primerApellido: '',
  segundoApellido: '',
  curp: '',
  rfc: '',
  codigoPostal: '',
  calle: '',
  numeroExterior: '',
  numeroInterior: '',
  estado: '',
  delegacion: '',
  colonia: '',
})

const errores = reactive({})
const usuarios = ref([])
const mostrarPopup = ref(false)
const mensajePopup = ref('')

const estados = [
  'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche',
  'Chiapas', 'Chihuahua', 'Ciudad de México', 'Coahuila', 'Colima',
  'Durango', 'Estado de México', 'Guanajuato', 'Guerrero', 'Hidalgo',
  'Jalisco', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo León', 'Oaxaca',
  'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí', 'Sinaloa',
  'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán',
  'Zacatecas',
]

// Al cargar la pantalla: GET users → llenar tabla
onMounted(async () => {
  try {
    const respuesta = await axios.get('https://jsonplaceholder.typicode.com/users')
    usuarios.value = respuesta.data
  } catch (error) {
    console.error('Error al cargar usuarios', error)
  }
})

function limpiarErrores() {
  Object.keys(errores).forEach((key) => delete errores[key])
}

async function guardar() {
  limpiarErrores()

  const resultado = validarTodo(form)

  if (!resultado.ok) {
    Object.assign(errores, resultado.errores)
    mensajePopup.value = 'Existen campos por validar'
    mostrarPopup.value = true
    return
  }

  mensajePopup.value = 'Campos validados correctamente'
  mostrarPopup.value = true

  // JSON que pide el examen
  const body = {
    infoUsuario: {
      Nombre: form.nombre,
      PrimerApellido: form.primerApellido,
      SegundoApellido: form.segundoApellido,
      CURP: form.curp,
      RFC: form.rfc,
    },
    Domicilio: {
      Calle: form.calle,
      CodigoPostal: form.codigoPostal,
      NumeroExterior: form.numeroExterior,
      NumeroInterior: form.numeroInterior,
      Estado: form.estado,
      Delegacion: form.delegacion,
      Colonia: form.colonia,
    },
  }

  try {
    const respuesta = await axios.post('https://httpbin.org/post', body)
    console.log('Respuesta del POST:', respuesta.data)
  } catch (error) {
    console.error('Error al guardar', error)
  }
}

function eliminarUsuario(id) {
  usuarios.value = usuarios.value.filter((u) => u.id !== id)
}

function cerrarPopup() {
  mostrarPopup.value = false
}
</script>

<template>
  <div class="contenedor">
    <h1>Identificación</h1>

    <form @submit.prevent="guardar">
      <!-- Nombre y apellidos -->
      <div class="fila tres">
        <div class="campo" :class="{ mal: errores.nombre }">
          <label>Nombre*</label>
          <input v-model="form.nombre" type="text" />
          <span v-if="errores.nombre" class="msg">{{ errores.nombre }}</span>
        </div>
        <div class="campo" :class="{ mal: errores.primerApellido }">
          <label>Primer apellido*</label>
          <input v-model="form.primerApellido" type="text" />
          <span v-if="errores.primerApellido" class="msg">{{ errores.primerApellido }}</span>
        </div>
        <div class="campo" :class="{ mal: errores.segundoApellido }">
          <label>Segundo apellido</label>
          <input v-model="form.segundoApellido" type="text" />
          <span v-if="errores.segundoApellido" class="msg">{{ errores.segundoApellido }}</span>
        </div>
      </div>

      <!-- CURP / RFC -->
      <div class="fila dos">
        <div class="campo" :class="{ mal: errores.curp }">
          <label>CURP*</label>
          <input v-model="form.curp" type="text" maxlength="18" />
          <span v-if="errores.curp" class="msg">{{ errores.curp }}</span>
        </div>
        <div class="campo" :class="{ mal: errores.rfc }">
          <label>RFC (con homoclave)*</label>
          <input v-model="form.rfc" type="text" maxlength="13" />
          <span v-if="errores.rfc" class="msg">{{ errores.rfc }}</span>
        </div>
      </div>

      <!-- CP / Calle -->
      <div class="fila cp-calle">
        <div class="campo" :class="{ mal: errores.codigoPostal }">
          <label>Código postal*</label>
          <input v-model="form.codigoPostal" type="text" maxlength="5" />
          <span v-if="errores.codigoPostal" class="msg">{{ errores.codigoPostal }}</span>
        </div>
        <div class="campo" :class="{ mal: errores.calle }">
          <label>Calle*</label>
          <input v-model="form.calle" type="text" />
          <span v-if="errores.calle" class="msg">{{ errores.calle }}</span>
        </div>
      </div>

      <!-- Ext / Int / Estado -->
      <div class="fila tres">
        <div class="campo" :class="{ mal: errores.numeroExterior }">
          <label>Número exterior*</label>
          <input v-model="form.numeroExterior" type="text" maxlength="5" />
          <span v-if="errores.numeroExterior" class="msg">{{ errores.numeroExterior }}</span>
        </div>
        <div class="campo" :class="{ mal: errores.numeroInterior }">
          <label>Número interior</label>
          <input v-model="form.numeroInterior" type="text" maxlength="10" />
          <span v-if="errores.numeroInterior" class="msg">{{ errores.numeroInterior }}</span>
        </div>
        <div class="campo" :class="{ mal: errores.estado }">
          <label>Estado*</label>
          <select v-model="form.estado">
            <option value="">Seleccione...</option>
            <option v-for="e in estados" :key="e" :value="e">{{ e }}</option>
          </select>
          <span v-if="errores.estado" class="msg">{{ errores.estado }}</span>
        </div>
      </div>

      <!-- Delegación / Colonia -->
      <div class="fila dos">
        <div class="campo" :class="{ mal: errores.delegacion }">
          <label>Delegación / Municipio*</label>
          <input v-model="form.delegacion" type="text" />
          <span v-if="errores.delegacion" class="msg">{{ errores.delegacion }}</span>
        </div>
        <div class="campo" :class="{ mal: errores.colonia }">
          <label>Colonia*</label>
          <input v-model="form.colonia" type="text" />
          <span v-if="errores.colonia" class="msg">{{ errores.colonia }}</span>
        </div>
      </div>

      <button type="submit" class="btn-guardar">Guardar</button>
    </form>

    <!-- Tabla de usuarios -->
    <h2 class="titulo-tabla">Usuarios</h2>
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Website</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="u in usuarios" :key="u.id">
          <td>{{ u.id }}</td>
          <td>{{ u.name }}</td>
          <td>{{ u.email }}</td>
          <td>{{ u.website }}</td>
          <td>
            <button type="button" class="btn-edit" title="Editar">✎</button>
            <button type="button" class="btn-del" title="Eliminar" @click="eliminarUsuario(u.id)">🗑</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Extra: mapa -->
    <MapaUsuarios :usuarios="usuarios" />

    <!-- Popup -->
    <div v-if="mostrarPopup" class="fondo-popup" @click.self="cerrarPopup">
      <div class="popup">
        <p>{{ mensajePopup }}</p>
        <button type="button" @click="cerrarPopup">Cerrar</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.contenedor {
  max-width: 950px;
  margin: 0 auto;
  padding: 24px;
}

h1 {
  color: #1e293b;
  margin-bottom: 20px;
}

.fila {
  display: grid;
  gap: 16px;
  margin-bottom: 14px;
}

.tres {
  grid-template-columns: 1fr 1fr 1fr;
}

.dos {
  grid-template-columns: 1fr 1fr;
}

.cp-calle {
  grid-template-columns: 1fr 3fr;
}

label {
  display: block;
  color: #0d9488;
  font-size: 14px;
  margin-bottom: 4px;
}

input,
select {
  width: 100%;
  padding: 10px 12px;
  border: none;
  border-radius: 8px;
  background: #f1f5f9;
  font-size: 14px;
  box-sizing: border-box;
}

.mal input,
.mal select {
  outline: 2px solid #dc2626;
  background: #fef2f2;
}

.msg {
  display: block;
  color: #dc2626;
  font-size: 12px;
  margin-top: 3px;
}

.btn-guardar {
  margin-top: 8px;
  background: #0d9488;
  color: white;
  border: none;
  padding: 10px 28px;
  border-radius: 8px;
  font-size: 15px;
  cursor: pointer;
}

.btn-guardar:hover {
  background: #0f766e;
}

.titulo-tabla {
  margin-top: 40px;
  margin-bottom: 12px;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

th,
td {
  text-align: left;
  padding: 10px 12px;
  border-bottom: 1px solid #e5e7eb;
}

tbody tr:hover {
  background: #f3f4f6;
}

.btn-edit {
  color: #0d9488;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 16px;
  margin-right: 6px;
}

.btn-del {
  color: #dc2626;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 16px;
}

.fondo-popup {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.popup {
  background: white;
  padding: 24px 32px;
  border-radius: 12px;
  text-align: center;
  min-width: 260px;
}

.popup button {
  margin-top: 12px;
  background: #0d9488;
  color: white;
  border: none;
  padding: 8px 20px;
  border-radius: 8px;
  cursor: pointer;
}

@media (max-width: 700px) {
  .tres,
  .dos,
  .cp-calle {
    grid-template-columns: 1fr;
  }
}
</style>
