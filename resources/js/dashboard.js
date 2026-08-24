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

    if (jawaban.user.role == 'Guru') {
        
        jawaban.siswa.forEach((siswa) => {

            const halaman = document.getElementById('isiData');

            halaman.innerHTML = `

                <div>

                    <h3>${siswa.user.name}</h3>
                    <p>${siswa.user.email}</p>

                    <button>edit</button>
                    <button>detail</button>
                    <button>hapus</button>
                
                </div>


            `
        })
    }

    if (jawaban.user.role == 'Admin') {
        
        jawaban.akunPending.forEach((akun) => {

            const halaman = document.getElementById('isiData');

            halaman.innerHTML = `

            <div>
                <h3>${akun.user.name}</h3>
                <p>${akun.user.email}</p>

                <button class="izinMasuk" data-user-id="${akun.user.id}">Aktif</button>
            </div>
            `

        document.querySelectorAll('.izinMasuk').forEach((button) => {

            button.addEventListener('click', async function () {

                const userId = button.dataset.userId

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


