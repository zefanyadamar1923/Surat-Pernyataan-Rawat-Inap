<template>
  <router-view />
</template>

<script setup>
// Tidak perlu logic berat di sini karena sudah dihandle oleh views dan composables
</script>

<style>
/* Reset dasar untuk memastikan hasil cetak bersih */
@media print {
  body {
    background-color: white;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  /* Menyembunyikan elemen yang tidak perlu saat cetak (seperti scrollbar) */
  html,
  body {
    height: 100%;
    margin: 0 !important;
    padding: 0 !important;
    overflow: hidden;
  }
}

/* Styling scrollbar untuk tampilan layar agar lebih modern */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #f1f1f1;
}
::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>
