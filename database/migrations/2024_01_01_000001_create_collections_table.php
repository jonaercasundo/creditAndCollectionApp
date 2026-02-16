<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('collections', function (Blueprint $table) {
            $table->id();
            $table->string('collection_number')->unique();
            $table->foreignId('customer_id')->nullable()->constrained('users')->onDelete('set null');
            $table->string('customer_name');
            $table->string('customer_email')->nullable();
            $table->string('property_unit')->nullable();
            $table->foreignId('invoice_id')->nullable()->constrained()->onDelete('set null');
            $table->string('invoice_number')->nullable();
            $table->date('collection_date');
            $table->decimal('amount_collected', 15, 2)->default(0);
            $table->decimal('amount_expected', 15, 2)->default(0);
            $table->enum('payment_method', ['cash', 'check', 'bank_transfer', 'gcash', 'credit_card'])->default('cash');
            $table->enum('status', ['completed', 'pending', 'failed', 'refunded'])->default('pending');
            $table->string('collected_by')->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->index('collection_number');
            $table->index('customer_id');
            $table->index('invoice_id');
            $table->index('status');
            $table->index('collection_date');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('collections');
    }
};
