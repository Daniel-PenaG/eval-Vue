// Validaciones del examen

export function soloLetras(texto) {
  if (!texto || !texto.trim()) return false
  return /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/.test(texto.trim())
}

export function cincoNumeros(texto) {
  return /^\d{5}$/.test(String(texto).trim())
}

export function alfanumerico10(texto) {
  // Campo opcional: si está vacío, está bien
  if (!texto || !String(texto).trim()) return true
  return /^[A-Za-z0-9]{1,10}$/.test(String(texto).trim())
}

// CURP: 18 caracteres (estructura básica)
export function curpOk(curp) {
  return /^[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z0-9]\d$/i.test(String(curp).trim())
}

// RFC con homoclave: 12 o 13 caracteres
export function rfcOk(rfc) {
  return /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/i.test(String(rfc).trim())
}

export function validarTodo(form) {
  const errores = {}

  if (!form.nombre.trim()) errores.nombre = 'Nombre es obligatorio'
  else if (!soloLetras(form.nombre)) errores.nombre = 'Solo se permiten letras'

  if (!form.primerApellido.trim()) errores.primerApellido = 'Primer apellido es obligatorio'
  else if (!soloLetras(form.primerApellido)) errores.primerApellido = 'Solo se permiten letras'

  if (form.segundoApellido.trim() && !soloLetras(form.segundoApellido)) {
    errores.segundoApellido = 'Solo se permiten letras'
  }

  if (!form.curp.trim()) errores.curp = 'CURP es obligatorio'
  else if (!curpOk(form.curp)) errores.curp = 'La estructura de la CURP es incorrecta'

  if (!form.rfc.trim()) errores.rfc = 'RFC es obligatorio'
  else if (!rfcOk(form.rfc)) errores.rfc = 'La estructura del RFC es incorrecta'

  if (!form.codigoPostal.trim()) errores.codigoPostal = 'Código postal es obligatorio'
  else if (!cincoNumeros(form.codigoPostal)) errores.codigoPostal = 'Debe ser 5 números'

  if (!form.calle.trim()) errores.calle = 'Calle es obligatorio'

  if (!form.numeroExterior.trim()) errores.numeroExterior = 'Número exterior es obligatorio'
  else if (!cincoNumeros(form.numeroExterior)) errores.numeroExterior = 'Debe ser 5 números'

  if (!alfanumerico10(form.numeroInterior)) {
    errores.numeroInterior = 'Alfanumérico máximo 10 posiciones'
  }

  if (!form.estado.trim()) errores.estado = 'Estado es obligatorio'
  else if (!soloLetras(form.estado)) errores.estado = 'Solo se permiten letras'

  if (!form.delegacion.trim()) errores.delegacion = 'Delegación es obligatorio'
  else if (!soloLetras(form.delegacion)) errores.delegacion = 'Solo se permiten letras'

  if (!form.colonia.trim()) errores.colonia = 'Colonia es obligatorio'
  else if (!soloLetras(form.colonia)) errores.colonia = 'Solo se permiten letras'

  return {
    ok: Object.keys(errores).length === 0,
    errores,
  }
}
