<?php

    namespace App\Services;

    use App\Repositories\GuruRepository;


    class GuruServices {

        protected GuruRepository $guruRepository;

        public function __construct(GuruRepository $guruRepository) {

            $this->guruRepository = $guruRepository;

        }


        public function isi_guru() {

            return $this->guruRepository->isiGuru();

        }


    }







?>