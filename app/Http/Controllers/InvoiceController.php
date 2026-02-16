<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class InvoiceController extends Controller
{
    public function index()
    {
        return Inertia::render('Invoices');
    }
}
