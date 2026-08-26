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

    <input id="cariSiswa" placeholder="Cari Siswa..." type="text">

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

        <form id="editNow">
            <h1>Edit Siswa</h1>

            <p>Nama: </p>
            <input id="nama" placeholder="Nama..." type="text">

            <p>Kelas: </p>
            <input id="kelas" placeholder="Kelas..." type="text">
            <button  type="submit">Edit Siswa</button>

        </form>

        <button type="button" id="batalSiswa">batal</button>

    </dialog>


    <dialog id="showHapusModal">

        <p>Apakah anda yakin ingin menghapus siswa?</p>

        <button id="batalHapus">Batal</button>

        <form id="startHapus">

            <button type="submit">Hapus</button>

        </form>

    </dialog>

    <dialog id="showDetailSiswa">

        <img id="profileSiswa" alt="profile" width="100px" height="100px">
        <h1 id="namaSiswa"></h1>
        <p id="emailSiswa"></p>
        <p id="kelasSiswa"></p>
        <p id="statusSiswa"></p>

        <button id="tutupSiswa">Tutup</button>


    </dialog>




    @vite('resources/js/dashboard.js')
    
</body>
</html>