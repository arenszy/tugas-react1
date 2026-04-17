import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const calonPeserta = [
    {nama: 'Raisya', nilaiUjian: 85},
    {nama: 'Gilang', nilaiUjian: 60},
    {nama: 'khodijah', nilaiUjian: 95},
    {nama: 'ziyad', nilaiUjian: 70},
    {nama: 'rama', nilaiUjian: 88},
  ];

  const pesertaLolos = calonPeserta.filter(
    peserta => peserta.nilaiUjian >= 80
  );
  console.log(pesertaLolos);

  const daftarNamaLolos = pesertaLolos.map(peserta => peserta.nama)
  console.log( "🎉 Daftar Peserta Lolos:", daftarNamaLolos);

  return (
    <>

    </>
  )
}

export default App
