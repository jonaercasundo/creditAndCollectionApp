<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Collection extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'collection_number',
        'customer_id',
        'customer_name',
        'customer_email',
        'property_unit',
        'invoice_id',
        'invoice_number',
        'collection_date',
        'amount_collected',
        'amount_expected',
        'payment_method',
        'status',
        'collected_by',
        'notes',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'collection_date' => 'date',
        'amount_collected' => 'decimal:2',
        'amount_expected' => 'decimal:2',
    ];

    /**
     * Payment methods available for collections
     */
    public const PAYMENT_METHODS = [
        'cash' => 'Cash',
        'check' => 'Check',
        'bank_transfer' => 'Bank Transfer',
        'gcash' => 'GCash',
        'credit_card' => 'Credit Card',
    ];

    /**
     * Statuses available for collections
     */
    public const STATUSES = [
        'completed' => 'Completed',
        'pending' => 'Pending',
        'failed' => 'Failed',
        'refunded' => 'Refunded',
    ];

    /**
     * Generate a unique collection number
     */
    public static function generateCollectionNumber(): string
    {
        $prefix = 'COL-' . date('Y') . '-';
        $lastCollection = self::where('collection_number', 'like', $prefix . '%')
            ->orderBy('collection_number', 'desc')
            ->first();

        if ($lastCollection) {
            $lastNumber = (int) substr($lastCollection->collection_number, -3);
            $newNumber = str_pad($lastNumber + 1, 3, '0', STR_PAD_LEFT);
        } else {
            $newNumber = '001';
        }

        return $prefix . $newNumber;
    }

    /**
     * Determine if the collection is fully paid
     */
    public function isFullyPaid(): bool
    {
        return $this->amount_collected >= $this->amount_expected;
    }

    /**
     * Get the remaining amount to be collected
     */
    public function getRemainingAmount(): float
    {
        return max(0, $this->amount_expected - $this->amount_collected);
    }
}
