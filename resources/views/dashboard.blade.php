<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard</title>
    <meta name="csrf-token" content="{{ csrf_token() }}">
</head>
<body>

    <h1>Dashboard</h1>


    <h2 id="judul"></h2>

    <form action="/profile">

        <button>Profile</button>


    </form>

    <p id="notif"></p>

    <h3 id="anggotaPending"></h3>

    <div id="isiPending">

    </div>


    <h3 id="anggotaSiswa"></h3>


    <div id="isiData">


    </div>

    <h3 id="anggotaGuru"></h3>

    <div id="isiGuru">

    </div>

    <dialog id="modelSiswa">

        <h1>Edit Siswa</h1>

        <p>Nama: </p>
        <input placeholder="Nama..." type="text">

        <p>Kelas: </p>
        <input placeholder="Kelas..." type="text">



        <button class="batalSiswa">batal</button>
        <button>Edit Siswa</button>



    </dialog>




    @vite('resources/js/dashboard.js')
    
</body>
</html>