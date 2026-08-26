<?php

namespace App\Http\Controllers;

use App\Services\AuthServices;
use Illuminate\Http\Request;

use App\Services\ProfileServices;
use App\Services\SiswaServices;
use App\Services\GuruServices;




class dashboardController extends Controller
{

    protected ProfileServices $profileServices;
    protected AuthServices $authServices;
    protected GuruServices $guruServices;

    protected SiswaServices $siswaServices;

    public function __construct(ProfileServices $profileServices, AuthServices $authServices, SiswaServices $siswaServices, GuruServices $guruServices) {

        $this->profileServices = $profileServices;
        $this->authServices = $authServices;
        $this->siswaServices = $siswaServices;
        $this->guruServices = $guruServices;

    }

    public function dashboard(Request $request) {

        $user = $request->user();

        $guru = [];
        
        $akunPending = [];
       
        if ($user->role == 'Admin') {
             $akunPending = $this->authServices->akun_pending();
             $guru = $this->guruServices->isi_guru();

        }

        $siswa = [];

        if ($user->role == 'Guru' || $user->role == 'Admin') {

            $siswa = $this->siswaServices->isi_siswa();

        }
       
    
        return response()->json([

            'ok' => true,
            'user' => $user,
            'akunPending' => $akunPending,
            'siswa' => $siswa,
            'guru' => $guru
            

        ]);

    }

    public function profile(Request $request) {

        $user = $request->user();

        return response()->json([

            'ok' => true,
            'user' => $user

        ]);

    }

    public function changeFoto(Request $request) {

        $user = $request->user();

        $file = $request->file('foto');

        $path = $file->store('profile', 'public');

        $this->profileServices->change_foto($user->id, $path);

        return response()->json([

            'ok' => true,
            'user' => $user,

        ]);

    }


    public function izinMasuk($id) {

        $this->authServices->izin_masuk($id);


        return response()->json([

            'status' => true,
            'pesan' => 'akun berhasil diizinkan'

        ]);

    }


    public function editSiswa($id, Request $request) {

        $this->siswaServices->edit_siswa($id, $request->all());


        return response()->json([

            'ok' => true

        ]);

    }

    public function hapusSiswa($id) {

        $this->siswaServices->hapus_siswa($id);

        return response()->json([

            'ok' => true

        ]);

    }
    //
}
