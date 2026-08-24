<?php

    namespace App\Models;

    use Illuminate\Foundation\Auth\User as Authenticatable;
    use Illuminate\Notifications\Notifiable;
    use Laravel\Sanctum\HasApiTokens;

    use App\Models\StatusAkun;


    class User extends Authenticatable {

        use HasApiTokens, Notifiable;


        protected $fillable = [

            'name',
            'email',
            'password',
            'role',
            'gambar',
            'status',
            'kelas'

        ];


        public function akun_pending() {

            return $this->hasMany(StatusAkun::class);

        }

        public function siswa() {

            return $this->hasMany(Siswa::class);

        }

        public function guru() {

            return $this->hasMany(Guru::class);

        }

        



    }


?>