<?php

    namespace App\Services;


    use App\Repositories\SiswaRepository;
    use App\Repositories\AuthRepository;

    class SiswaServices {

        protected SiswaRepository $siswaRepository;
        protected AuthRepository $authRepository;

        public function __construct(SiswaRepository $siswaRepository, AuthRepository $authRepository) {

            $this->siswaRepository = $siswaRepository;
            $this->authRepository = $authRepository;

        }

        public function isi_siswa() {


            return $this->siswaRepository->isiSiswa();


        }

        public function edit_siswa($id, array $data) {

            $data_user = $this->authRepository->getAkunById($id);

            $data_user->update([

                'name' => $data['nama'],
                'kelas' => $data['kelas']

            ]);


            return $data_user;


        }

        public function hapus_siswa($id) {

            $data_user = $this->authRepository->getAkunById($id);

            $data_user->delete();

            return $data_user;

        }


    }











?>