<?php

namespace App\Http\Controllers;

use App\Models\Collection;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class CollectionController extends Controller
{
    /**
     * Display a listing of the collections.
     */
    public function index()
    {
        $collections = Collection::orderBy('created_at', 'desc')->get();
        
        return Inertia::render('Collections', [
            'collections' => $collections
        ]);
    }

    /**
     * Store a newly created collection in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'customer_id' => 'nullable|exists:users,id',
            'customer_name' => 'required|string|max:255',
            'customer_email' => 'nullable|email|max:255',
            'property_unit' => 'nullable|string|max:255',
            'invoice_id' => 'nullable|exists:invoices,id',
            'invoice_number' => 'nullable|string|max:255',
            'collection_date' => 'required|date',
            'amount_collected' => 'required|numeric|min:0',
            'amount_expected' => 'required|numeric|min:0',
            'payment_method' => 'required|in:cash,check,bank_transfer,gcash,credit_card',
            'notes' => 'nullable|string',
        ]);

        // Determine status based on amount
        $status = 'pending';
        if ($validated['amount_collected'] >= $validated['amount_expected'] && $validated['amount_collected'] > 0) {
            $status = 'completed';
        } elseif ($validated['amount_collected'] === 0) {
            $status = 'pending';
        }

        $collection = Collection::create([
            'collection_number' => Collection::generateCollectionNumber(),
            'customer_id' => $validated['customer_id'] ?? null,
            'customer_name' => $validated['customer_name'],
            'customer_email' => $validated['customer_email'] ?? null,
            'property_unit' => $validated['property_unit'] ?? null,
            'invoice_id' => $validated['invoice_id'] ?? null,
            'invoice_number' => $validated['invoice_number'] ?? null,
            'collection_date' => $validated['collection_date'],
            'amount_collected' => $validated['amount_collected'],
            'amount_expected' => $validated['amount_expected'],
            'payment_method' => $validated['payment_method'],
            'status' => $status,
            'collected_by' => Auth::user()->name ?? 'System',
            'notes' => $validated['notes'] ?? null,
        ]);

        return redirect()->route('collections')->with('success', 'Collection recorded successfully!');
    }

    /**
     * Display the specified collection.
     */
    public function show(Collection $collection)
    {
        return Inertia::render('Collections/Show', [
            'collection' => $collection
        ]);
    }

    /**
     * Update the specified collection in storage.
     */
    public function update(Request $request, Collection $collection)
    {
        $validated = $request->validate([
            'customer_name' => 'sometimes|required|string|max:255',
            'customer_email' => 'nullable|email|max:255',
            'property_unit' => 'nullable|string|max:255',
            'collection_date' => 'sometimes|required|date',
            'amount_collected' => 'sometimes|required|numeric|min:0',
            'amount_expected' => 'sometimes|required|numeric|min:0',
            'payment_method' => 'sometimes|required|in:cash,check,bank_transfer,gcash,credit_card',
            'status' => 'sometimes|required|in:completed,pending,failed,refunded',
            'notes' => 'nullable|string',
        ]);

        // Update status based on amount if not explicitly set
        if (!isset($validated['status']) && isset($validated['amount_collected']) && isset($validated['amount_expected'])) {
            if ($validated['amount_collected'] >= $validated['amount_expected'] && $validated['amount_collected'] > 0) {
                $validated['status'] = 'completed';
            } elseif ($validated['amount_collected'] === 0) {
                $validated['status'] = 'pending';
            }
        }

        $collection->update($validated);

        return redirect()->route('collections')->with('success', 'Collection updated successfully!');
    }

    /**
     * Remove the specified collection from storage.
     */
    public function destroy(Collection $collection)
    {
        $collection->delete();

        return redirect()->route('collections')->with('success', 'Collection deleted successfully!');
    }
}
