<script setup>
import logo from '../assets/logo.png'

defineProps({
  title: {
    type: String,
    default: 'Surat Pernyataan Rawat Inap',
  },
})
</script>

<template>
  <header
    class="bg-white shadow-sm p-4 md:p-5 mb-8 flex flex-col md:flex-row items-center relative z-10 w-full"
  >
    <div
      class="flex items-center gap-4 md:border-r md:border-slate-100 md:pr-10 md:absolute md:left-5 mb-4 md:mb-0"
    >
      <img :src="logo" alt="Logo" class="w-10 h-10 md:w-12 md:h-12 object-contain" />
      <div
        class="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase leading-tight text-left"
      >
        Unit Rawat Inap<br />
        <span class="text-blue-600 text-xs font-black">RSK Ngesti Waluyo</span>
      </div>
    </div>

    <div class="w-full flex justify-center px-4">
      <h1
        class="text-lg md:text-xl lg:text-2xl font-black text-slate-800 tracking-tight uppercase text-center max-w-[60%] md:max-w-full"
      >
        {{ title }}
      </h1>
    </div>
  </header>
</template>
