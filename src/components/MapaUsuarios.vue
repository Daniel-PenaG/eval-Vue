<script setup>
import { onMounted, ref, watch } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const props = defineProps({
  usuarios: { type: Array, default: () => [] },
})

const mapaDiv = ref(null)
let mapa = null
let capaMarcadores = null

onMounted(() => {
  mapa = L.map(mapaDiv.value).setView([20, 0], 2)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap',
  }).addTo(mapa)

  capaMarcadores = L.layerGroup().addTo(mapa)
  dibujarMarcadores()
})

function dibujarMarcadores() {
  if (!mapa || !capaMarcadores) return

  capaMarcadores.clearLayers()

  props.usuarios.forEach((u) => {
    const lat = Number(u.address.geo.lat)
    const lng = Number(u.address.geo.lng)

    L.marker([lat, lng])
      .bindPopup(u.name + '<br>lat: ' + lat + '<br>lng: ' + lng)
      .addTo(capaMarcadores)
  })
}

watch(() => props.usuarios, dibujarMarcadores)
</script>

<template>
  <div class="mapa-box">
    <h2>Mapa (lat / lng)</h2>
    <div ref="mapaDiv" class="mapa"></div>
  </div>
</template>

<style scoped>
.mapa-box {
  margin-top: 30px;
}

.mapa {
  height: 380px;
  width: 100%;
  border-radius: 8px;
}
</style>
