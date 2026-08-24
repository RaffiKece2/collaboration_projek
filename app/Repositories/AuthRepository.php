<?php
    namespace App\Repositories;

    use App\Models\User;
    use App\Models\StatusAkun;


    class AuthRepository {

        public function daftarAkunAdmin(array $data) {

            $getInput = [

                'name' => $data['nama'],
                'email' => $data['email'],
                'password' => $data['password'],
                'role' => $data['role'],
                'kelas' => $data['kelas'],
                'status' => 'aktif'
                
                ];

                


            return User::create($getInput);


        }


        public function daftarAkun(array $data) {

            $getInput = [

                'name' => $data['nama'],
                'email' => $data['email'],
                'password' => $data['password'],
                'role' => $data['role'],
                'kelas' => $data['kelas'],
                'status' => 'pending'
                
                ];

            
            $user = User::create($getInput);

            StatusAkun::create([

                'user_id' => $user->id
            ]) ;


            return $user;


        }


        public function getAkunByEmail($email) {

            return User::where('email', $email)->first();

        }

        public function getAkunById($id) {

            return User::find($id);

        }


        public function akunPending() {

            return StatusAkun::with('user')->get();

        }

        public function getStatus($id) {

            return StatusAkun::where('user_id', $id)->first();

        }   



    }








?>