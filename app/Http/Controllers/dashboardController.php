<?php

namespace App\Http\Controllers;

use App\Services\AuthServices;
use Illuminate\Http\Request;

use App\Services\ProfileServices;




class dashboardController extends Controller
{

    protected ProfileServices $profileServices;
    protected AuthServices $authServices;

    public function __construct(ProfileServices $profileServices, AuthServices $authServices) {

        $this->profileServices = $profileServices;
        $this->authServices = $authServices;

    }

    public function dashboard(Request $request) {

        $user = $request->user();
       
        $akunPending = $this->authServices->akun_pending();

        return response()->json([

            'ok' => true,
            'user' => $user,
            'akunPending' => $akunPending
            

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
