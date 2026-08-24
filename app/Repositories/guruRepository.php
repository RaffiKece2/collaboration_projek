<?php

    namespace App\Repositories;


    use App\Models\Guru;


    class GuruRepository {

        public function tambahGuru($user_id) {


            return Guru::create([

                'user_id' => $user_id

            ]);

        }

        public function isiGuru() {

            return Guru::with('siswa')->get();

        }


    }










?>