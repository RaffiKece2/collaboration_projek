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

        const cariSiswa = document.getElementById('cariSiswa');

        const halaman = document.getElementById('isiData');


        halaman.addEventListener('click',  async (e) => {

    const button = e.target.closest('button');

    if (!button) return;

    const siswaId = button.dataset.siswaId;

    if (button.classList.contains('editSiswa')) {

        console.log('EDIT:', siswaId);

        siswaModel.showModal();

        const responseEdit = await fetch(`/siswa_edit/${siswaId}`, {

                            method: 'PATCH',

                            headers: {
                        
                                'Content-Type' : 'application/json',
                                'Accept' : 'application/json',

                                'X-CSRF-TOKEN' : document.querySelector('meta[name="csrf-token"]').content,

                                'Authorization' : `Bearer ${token}`

                            },

                            body : JSON.stringify({

                                nama: nama_edit,
                                kelas: kelas_edit

                            })

                        });

                const jawabanEdit = await responseEdit.json();

                if (jawabanEdit.ok) {

                    document.getElementById('notif').textContent = "siswa berhasil diubah"

                }else {

                    document.getElementById('notif').textContent = "siswa gagal diedit"
                }

    }

    if (button.classList.contains('detailSiswa')) {

        console.log('DETAIL:', siswaId);

        const dataSiswa = jawaban.siswa.find((siswa) => {
            return siswa.user.id == siswaId;
        });

        if (!dataSiswa) return;

        document.getElementById('namaSiswa').textContent =
            `Nama: ${dataSiswa.user.name}`;

        document.getElementById('emailSiswa').textContent =
            `Email: ${dataSiswa.user.email}`;

        document.getElementById('kelasSiswa').textContent =
            `Kelas: ${dataSiswa.user.kelas}`;

        document.getElementById('statusSiswa').textContent =
            `Status: ${dataSiswa.user.status}`;

        document.getElementById('profileSiswa').src =
            `storage/${dataSiswa.user.gambar}`;

        showDetail.showModal();
    }

    if (button.classList.contains('hapusSiswa')) {

        console.log('HAPUS:', siswaId);

        hapusModal.showModal();

        const responseHapus = await fetch(`/hapus_siswa/${siswaId}`, {

                            method: 'DELETE',

                            headers: {

                                'Accept' : 'application/json',

                                'Authorization' : `Bearer ${token}`,

                                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content
                            }


                        });

                        const jawabanHapus = await responseHapus.json();


                        if (jawabanHapus.ok) {

                            document.getElementById('notif').textContent = "siswa berhasil dihapus"
                        }else {

                            document.getElementById('notif').textContent = "siswa gagal dihapus"
                        }

        // gunakan siswaId di sini untuk request DELETE
    }

});



        function renderSiswa(data) {



            halaman.innerHTML = "";


            data.forEach((siswa) => {
                
            halaman.innerHTML += `

                <div>

                    <h3>Name: ${siswa.user.name}</h3>
                    <p> Email: ${siswa.user.email}</p>
                    <p> Kelas: ${siswa.user.kelas}</p>

                    <button class="editSiswa" type="button" data-siswa-id="${siswa.user.id}">edit</button>
                    <button class="detailSiswa" type="sumbit" data-siswa-id="${siswa.user.id}">detail</button>
                    <button class="hapusSiswa" type="button" data-siswa-id="${siswa.user.id}">hapus</button>4
                    
                
                </div>


            `


            })

        }

        cariSiswa.addEventListener('input', function () {

            const keyword = this.value.toLowerCase();

            const hasil = jawaban.siswa.filter((siswa) => {

                return siswa.user.name.toLowerCase().includes(keyword)
            });

            renderSiswa(hasil)
        })
        
            renderSiswa(jawaban.siswa)

            

            
            const editSiswa = document.querySelectorAll('.editSiswa');
            const hapusSiswa = document.querySelectorAll('.hapusSiswa');
            const hapusModal = document.getElementById('showHapusModal')
            const batalHapus = document.getElementById('batalHapus');

            const siswaModel = document.getElementById('modelSiswa');

            const batal = document.getElementById('batalSiswa');

            const detailSiswa = document.querySelectorAll('.detailSiswa');
            const showDetail = document.getElementById('showDetailSiswa');

            const tutupSiswa = document.getElementById('tutupSiswa')


            batal.addEventListener('click', () => {

                siswaModel.close();
            })
            



            detailSiswa.forEach((button) => {

                button.addEventListener('click', () => {

                    const siswaId = button.dataset.siswaId

                    const dataSiswa = jawaban.siswa.find((siswa) => {

                        return siswa.user.id == siswaId
                    });


                    document.getElementById('namaSiswa').textContent = `Nama: ${dataSiswa.user.name}`
                    document.getElementById('emailSiswa').textContent = `Email: ${dataSiswa.user.email}`
                    document.getElementById('kelasSiswa').textContent = `Kelas: ${dataSiswa.user.kelas}`
                    document.getElementById('statusSiswa').textContent = `Status: ${dataSiswa.user.status}`
                    document.getElementById('profileSiswa').src =  `storage/${dataSiswa.user.gambar}`

                    showDetail.showModal();
                    
                    

                })

            })

            tutupSiswa.addEventListener('click', () => {

                showDetail.close()
            })




            hapusSiswa.forEach((button) => {

                button.addEventListener('click', () => {

                    hapusModal.showModal();

                    const startHapus = document.getElementById('startHapus');

                    const siswaId = button.dataset.siswaId

                    startHapus.addEventListener('submit', async function (e) {

                        e.preventDefault()

                        const responseHapus = await fetch(`/hapus_siswa/${siswaId}`, {

                            method: 'DELETE',

                            headers: {

                                'Accept' : 'application/json',

                                'Authorization' : `Bearer ${token}`,

                                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content
                            }


                        });

                        const jawabanHapus = await responseHapus.json();


                        if (jawabanHapus.ok) {

                            document.getElementById('notif').textContent = "siswa berhasil dihapus"
                        }else {

                            document.getElementById('notif').textContent = "siswa gagal dihapus"
                        }




                    })


                })

            })

            batalHapus.addEventListener('click', () => {

                hapusModal.close();
            })




            editSiswa.forEach((button) => {

                button.addEventListener('click',  () => {   

                    siswaModel.showModal();

                     const editNow = document.getElementById('editNow');

                    const siswaId = button.dataset.siswaId;

                    editNow.addEventListener('submit', async function (e) {

                        
                        const nama_edit = document.getElementById('nama').value
                        const kelas_edit = document.getElementById('kelas').value

                        e.preventDefault()


                        const responseEdit = await fetch(`/siswa_edit/${siswaId}`, {

                            method: 'PATCH',

                            headers: {
                        
                                'Content-Type' : 'application/json',
                                'Accept' : 'application/json',

                                'X-CSRF-TOKEN' : document.querySelector('meta[name="csrf-token"]').content,

                                'Authorization' : `Bearer ${token}`

                            },

                            body : JSON.stringify({

                                nama: nama_edit,
                                kelas: kelas_edit

                            })

                        });

                const jawabanEdit = await responseEdit.json();

                if (jawabanEdit.ok) {

                    document.getElementById('notif').textContent = "siswa berhasil diubah"

                }else {

                    document.getElementById('notif').textContent = "siswa gagal diedit"
                }

            })

            batal.forEach((cancel) => {

                cancel.addEventListener('click', () => {

                    siswaModel.close();

                })

            })


            }
    
        )

    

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

            )}

        }
