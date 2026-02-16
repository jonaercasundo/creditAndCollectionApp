<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
class CustomerController extends Controller
{
    public function customers()
    {
        return Inertia::render('Customers');
    }
}
