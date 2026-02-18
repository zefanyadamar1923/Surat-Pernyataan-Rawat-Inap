<script setup>
import { ref, onMounted } from 'vue'

// Menggunakan emit 'save' agar konsisten dengan HomeView
const emit = defineEmits(['save'])

const canvasRef = ref(null)
const isDrawing = ref(false)
const ctx = ref(null)
const isEmpty = ref(true) // State untuk mengecek apakah kanvas kosong

onMounted(() => {
  const canvas = canvasRef.value
  ctx.value = canvas.getContext('2d')

  // Setup resolusi tinggi untuk retina display
  const ratio = Math.max(window.devicePixelRatio || 1, 1)
  canvas.width = canvas.offsetWidth * ratio
  canvas.height = canvas.offsetHeight * ratio
  ctx.value.scale(ratio, ratio)

  ctx.value.strokeStyle = '#000'
  ctx.value.lineWidth = 2
  ctx.value.lineCap = 'round'
  ctx.value.lineJoin = 'round'
})

const startDrawing = (e) => {
  isDrawing.value = true
  isEmpty.value = false
  draw(e)
}

const stopDrawing = () => {
  if (!isDrawing.value) return
  isDrawing.value = false
  ctx.value.beginPath()
  saveSignature() // Auto save saat selesai garis
}

const draw = (e) => {
  if (!isDrawing.value) return

  // Support Mouse & Touch
  const clientX = e.touches ? e.touches[0].clientX : e.clientX
  const clientY = e.touches ? e.touches[0].clientY : e.clientY

  const rect = canvasRef.value.getBoundingClientRect()
  const x = clientX - rect.left
  const y = clientY - rect.top

  ctx.value.lineTo(x, y)
  ctx.value.stroke()
  ctx.value.beginPath()
  ctx.value.moveTo(x, y)
}

const saveSignature = () => {
  if (isEmpty.value) {
    emit('save', null)
    return
  }
  const dataUrl = canvasRef.value.toDataURL('image/png')
  emit('save', dataUrl)
}

const clearCanvas = () => {
  const canvas = canvasRef.value
  ctx.value.clearRect(0, 0, canvas.width, canvas.height) // Hapus seluruh area
  isEmpty.value = true
  emit('save', null) // Kirim null saat dihapus
}

defineExpose({ clearCanvas })
</script>

<template>
  <div
    class="border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-xl bg-slate-50/50 relative overflow-hidden h-full touch-none select-none"
  >
    <canvas
      ref="canvasRef"
      class="w-full h-full cursor-crosshair block"
      @mousedown="startDrawing"
      @mousemove="draw"
      @mouseup="stopDrawing"
      @mouseleave="stopDrawing"
      @touchstart.prevent="startDrawing"
      @touchmove.prevent="draw"
      @touchend.prevent="stopDrawing"
    ></canvas>

    <div v-if="!isEmpty" class="absolute bottom-2 right-2 z-10">
      <button
        type="button"
        @click="clearCanvas"
        class="text-[10px] bg-red-100/90 text-red-600 px-2 py-1 rounded shadow-sm hover:bg-red-200 transition backdrop-blur-sm"
      >
        Hapus
      </button>
    </div>

    <div
      v-if="isEmpty"
      class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30"
    >
      <span class="text-xs text-slate-500 font-medium">Tanda Tangan Disini</span>
    </div>
  </div>
</template>

<style scoped>
.touch-none {
  touch-action: none;
}
</style>
