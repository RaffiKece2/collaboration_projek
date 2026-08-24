<?php

    namespace App\Services;


    use App\Repositories\SiswaRepository;

    class SiswaServices {

        protected SiswaRepository $siswaRepository;

        public function __construct(SiswaRepository $siswaRepository) {

            $this->siswaRepository = $siswaRepository;

        }

        public function isi_siswa() {


            return $this->siswaRepository->isiSiswa();


        }


    }











?>