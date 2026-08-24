<?php

    namespace App\Repositories;


    use App\Models\Siswa;


    class SiswaRepository {


        public function tambahSiswa($user_id) {


            return Siswa::create([

                'user_id' => $user_id

            ]);

        }
        
        public function isiSiswa() {

            return Siswa::with('user')->get();

        }




    }










?>