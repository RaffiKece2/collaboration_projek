<?php

namespace App\Http\Controllers;

use App\Services\AuthServices;
use Illuminate\Http\Request;

use App\Services\ProfileServices;
use App\Services\SiswaServices;




class dashboardController extends Controller
{

    protected ProfileServices $profileServices;
    protected AuthServices $authServices;

    protected SiswaServices $siswaServices;

    public function __construct(ProfileServices $profileServices, AuthServices $authServices, SiswaServices $siswaServices) {

        $this->profileServices = $profileServices;
        $this->authServices = $authServices;
        $this->siswaServices = $siswaServices;

    }

    public function dashboard(Request $request) {

        $user = $request->user();

        $akunPending = [];
       
        if ($user->role == 'Admin') {
             $akunPending = $this->authServices->akun_pending();

        }

        $siswa = [];

        if ($user->role == 'Guru') {

            $siswa = $this->siswaServices->isi_siswa();

        }
       
    
        return response()->json([

            'ok' => true,
            'user' => $user,
            'akunPending' => $akunPending,
            'siswa' => $siswa
            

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
    //
}
