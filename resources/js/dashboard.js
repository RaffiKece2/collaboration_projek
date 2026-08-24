const token = localStorage.getItem('token');

const response = await fetch('/dashboard_data', {

    method: 'GET',
    
    headers: {
        'Accept' : 'application/json',
        'Authorization' : `Bearer ${token}`
    }
});

const jawaban = await response.json();

if (jawaban.ok) {

    document.getElementById('judul').textContent = `Halo ${jawaban.user.name}`

    console.log(jawaban.akunPending);

    if (jawaban.user.role == 'Guru' || jawaban.user.role == 'Admin') {
        
        jawaban.siswa.forEach((siswa) => {


            const halaman = document.getElementById('isiData');

            halaman.innerHTML += `

                <div>

                    <h3>Name: ${siswa.user.name}</h3>
                    <p> Email: ${siswa.user.email}</p>
                    <p> Kelas: ${siswa.user.kelas}</p>

                    <button class="editSiswa" type="button" data-siswa-id="${siswa.user.id}">edit</button>
                    <button>detail</button>
                    <button>hapus</button>
                
                </div>


            `

            const editSiswa = document.querySelectorAll('.editSiswa');

            const siswaModel = document.getElementById('modelSiswa');

            const batal = document.querySelectorAll('.batalSiswa');

            editSiswa.forEach((button) => {

                button.addEventListener('click',  () => {

                    const siswaId = button.dataset.siswaId;

                    siswaModel.showModal();


                })

            })

            batal.forEach((cancel) => {

                cancel.addEventListener('click', () => {

                    siswaModel.close();

                })

            })
        })

    }

    if (jawaban.user.role == 'Admin') {


        document.getElementById('anggotaSiswa').textContent = "Anggota Siswa: "
        const judul = document.getElementById('anggotaPending').textContent = "Akun Pending: "


        console.log(jawaban.guru);

        jawaban.guru.forEach((guru) => {

            document.getElementById('anggotaGuru').textContent = "Anggota Guru: "

            const halamanGuru = document.getElementById('isiGuru');

            halamanGuru.innerHTML += `

                <div>

                    <h3>${guru.user.name}</h3>
                    <p>${guru.user.email}</p>

                    <button>Detail</button>
                    <button>Edit</button>
                    <button>Hapus</button>


                </div>
            
            `

        })
        
        jawaban.akunPending.forEach((akun) => {

            const halaman = document.getElementById('isiPending');

            halaman.innerHTML += `

            <div class="akun-pending" data-user-id="${akun.user.id}">
                <h3>${akun.user.name}</h3>
                <p>${akun.user.email}</p>

                <button class="izinMasuk" data-user-id="${akun.user.id}">Aktif</button>
            </div>
            `

        document.querySelectorAll('.izinMasuk').forEach((button) => {

            button.addEventListener('click', async function () {

                const userId = button.dataset.userId

                const akunElemen = document.querySelector(`.akun-pending[data-user-id="${userId}"]`);
    

                if (akunElemen) {
                    akunElemen.remove();
                    judul.remove();
                    
                }

                const responseIzin = await fetch(`/status_akun/${userId}`, {

                    method: 'PATCH',

                    headers: {

                        'Accept' : 'application/json',
                        'Authorization' : `Bearer ${token}`,
                        'X-CSRF-TOKEN' : document.querySelector('meta[name="csrf-token"]').content
                    }
                });

                const jawabIzin = await responseIzin.json();

                if (jawabIzin.status) {

                    document.getElementById('notif').textContent = jawabIzin.pesan


                }else {

                    document.getElementById('notif').textContent = "gagal mengizinkan akun"
                }
            })

        });

    })

    }



}


