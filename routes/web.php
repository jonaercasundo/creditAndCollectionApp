<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\InvoiceController;
use App\Http\Controllers\CollectionController;
Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('dashboard', function () {
    return Inertia::render('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');
Route::get('/customers', [CustomerController::class, 'customers'])->name('customers');
Route::get('/invoices', [InvoiceController::class, 'index'])->name('invoices');
Route::get('/collections', [CollectionController::class, 'index'])->name('collections');
Route::post('/collections', [CollectionController::class, 'store'])->name('collections.store');
Route::delete('/collections/{collection}', [CollectionController::class, 'destroy'])->name('collections.destroy');
require __DIR__.'/settings.php';
