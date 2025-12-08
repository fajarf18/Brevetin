<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class GeminiService
{
    protected $apiKey;
    protected $baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

    public function __construct()
    {
        $this->apiKey = env('GEMINI_API_KEY');
    }

    public function generateContent($prompt)
    {
        if (!$this->apiKey) {
            return [
                'error' => 'Gemini API Key is missing. Please check your .env file.'
            ];
        }

        try {
            // Context instruction for the chatbot
            $systemInstruction = "Kamu adalah asisten AI yang membantu menjawab pertanyaan seputar 'Brevet Pajak' (Pelatihan Pajak). " .
                "Jawablah dengan sopan, informatif, dan menggunakan Bahasa Indonesia yang baik. " .
                "Jika pertanyaan di luar topik pajak atau brevet, arahkan kembali pengguna ke topik tersebut secara halus.";

            $response = Http::withHeaders([
                'Content-Type' => 'application/json',
            ])->post("{$this->baseUrl}?key={$this->apiKey}", [
                'contents' => [
                    [
                        'parts' => [
                            ['text' => $systemInstruction . "\n\nUser: " . $prompt]
                        ]
                    ]
                ]
            ]);

            if ($response->successful()) {
                $data = $response->json();
                // Extract the text from the response structure
                return $data['candidates'][0]['content']['parts'][0]['text'] ?? 'Maaf, saya tidak dapat memproses permintaan Anda saat ini.';
            } else {
                Log::error('Gemini API Error: ' . $response->body());
                return 'Maaf, terjadi kesalahan saat menghubungi layanan AI.';
            }
        } catch (\Exception $e) {
            Log::error('Gemini Service Exception: ' . $e->getMessage());
            return 'Terjadi kesalahan internal pada server.';
        }
    }
}
