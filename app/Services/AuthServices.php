<?php

    namespace App\Services;

    use App\Repositories\AuthRepository;
    use App\Repositories\SiswaRepository;
    use App\Repositories\GuruRepository;

    use Illuminate\Support\Facades\Hash;
    use Illuminate\Support\Facades\Storage;



    class AuthServices {

        protected AuthRepository $authRepository;

        protected SiswaRepository $siswaRepository;

        protected GuruRepository $guruRepository;

        public function __construct(AuthRepository $authRepository, SiswaRepository $siswaRepository, GuruRepository $guruRepository) {

            $this->authRepository = $authRepository;
            $this->siswaRepository = $siswaRepository;
            $this->guruRepository = $guruRepository;

        }

        public function akun_pending() {

            return $this->authRepository->akunPending();

        }


        public function tambah_akun(array $data) {

            $data['password'] = Hash::make($data['password']);

            if ($data['role'] == 'Admin' || $data['role'] == 'SuperAdmin') {

                return $this->authRepository->daftarAkunAdmin($data);

            }

            if ($data['role'] == 'Siswa') {

                $user = $this->authRepository->daftarAkun($data);

                return $this->siswaRepository->tambahSiswa($user->id);

            }

            if ($data['role'] == 'Guru') {

                $user = $this->authRepository->daftarAkun($data);

                return $this->guruRepository->tambahGuru($user->id);

            }


            
        }

        public function daftar_akun(array $data) {


            $user = $this->authRepository->getAkunByEmail($data['email']);

            if ($user && Hash::check($data['password'], $user->password)) {

                return response()->json([

                    'ok' => true,
                    'token' => $user->createToken('login-token')->plainTextToken,
                    'data' => $user

                ]);

            }

            return response()->json([

                'ok' => false

            ]);


        }


        public function edit_profile($id, array $data) {

            $data_user = $this->authRepository->getAkunById($id);

            $data_user->update([

                'name' => $data['nama'],
                'email' => $data['email'],

            ]);

            return $data_user;
            

        }

        public function change_password($data_user, array $data) {

            
            $data_user->password = Hash::make($data['password']);
            $data_user->save();

            return $data_user;

        }

        public function izin_masuk($id) {

            $data_user = $this->authRepository->getAkunById($id);

            $data_user->update([

                'status' => 'aktif'

            ]);

            if ($data_user->status == 'aktif') {

                $data_pending = $this->authRepository->getStatus($data_user->id);
                $data_pending->delete();
            }

            return $data_user;

        }

    

    }










?>