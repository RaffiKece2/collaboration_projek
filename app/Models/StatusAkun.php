<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StatusAkun extends Model
{

    protected $table = 'status_akun';

    protected $fillable = [

        'user_id'

    ];

    public function user() {

        return $this->belongsTo(User::class);

    }
    //
}
