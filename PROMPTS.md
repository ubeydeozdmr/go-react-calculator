# AI assistance and prompts

ChatGPT assisted with planning, Go and React explanations, troubleshooting, UI layout, code suggestions and review. Codex completed the frontend test setup and tests, adjusted the equals button, accessibility and display styles, simplified the operator fallback, removed unused template content, ran checks and drafted documentation.

The following excerpts preserve the original Turkish wording where available. Context in English summarizes the accompanying code, screenshots, logs and progress updates. This is a working record of the available project prompts, not a verbatim export of the whole conversation.

## Go implementation

- “En başta bahsettiğin bir backend go structure vardı, onu detaylı açıklayabilir misin? (Nerede ne tür şeyler olmalı gibi)”
- “Burada nerede hata yapıyor olabilirim?” — arithmetic package and incomplete test functions.
- “En son olarak 0.1 ve 0.2 float toplama sorunu üzerinde düşünebilirim.”
- “Tamamdır, bu noktadan sonra handler tarafına öncelik verebiliriz gibi.”
- “Buraya kadar olan kısımda yanlış gözüken yerler neler?” — review of the response writer.
- “Anladım, bu arada any konusunu düşündüm, sadece bu hatanın çözümü konusunda emin olamamıştım:” — assigning any to a float64 field.
- “response.go dosyasının son hali şu şekilde oldu:” — JSON encoding and error handling.
- “Son durum bildireyim:” — initial Add handler and ServeMux.
- “calculator.go handler biraz daha kurcaladım:” — optional numeric fields and shared decoding.
- “Burada divide hatası ile alakalı kafam karıştı: Birincisi, ikinci sayının 0'a bölümünden kaynaklı hata business logic ile ilgili, bu durumda handler tarafında da bununla ilgili ayrıca bir şeyler yapmamız gerekir mi? İkincisi ise nil dereference sorunu: Warning: nil dereference in dynamic method call”

## UI and integration

- “Ardından frontend tarafına geçmeliyim, React ve TypeScript mutlaka olmalı”
- “index.css dosyası şu anda şu şekilde:” — CSS reset, button fonts and layout screenshots.
- “Burada aklıma iki tip veri geliyor, ilki client tarafında son kullanıcının düğmelere basması sonucu olabilecek bir string/array/operasyon ("3+5=" gibi), diğeri ise server tarafından response ile alacağımız sonuç.” — state design and when to call the API.
- “useCalculator.ts için son durum aşağıdaki gibi:” — initial reducer, service and types.
- “Bir de eksi işaretinin iki farklı amacı olması meselesi var. useCalculator.ts son hali bu şekilde oldu, tavsiyelerin varsa düzeltebilirim:” — leading zeros, signs and other input transitions.
- “useCalculator.ts son durum bu şekilde (hook):” — separating reducer and hook.
- “Komponent entegrasyonunu yaptım, ancak bir sıkıntı var. Tuşlara bastığımda display'de herhangi bir güncelleme olmuyor.” — separate hook instances.
- “Bir de fetch fonksiyonunu geçici olarak ve absolute URL olarak localhost:3000'i gösterebilir miyiz? 127.0.0.1:3000 yazsam da yine de :5173'ün ardına ekliyor.” — Vite proxy and CORS.
- “floating number için bir düzeltme gerekebilir, epsilon aralığı gibi.” / “Failed ile başlayan hata mesajı backend kapalı iken alındı”

## Testing and handoff

- “Artık kriterlere dönebiliriz gibi” — review against the assignment.
- “calculator_test.go (handler) için bu test dosyası iyi gözüküyor mu, yoksa bazı yerler sıkıntılı/eksik/abartılı mı?” — followed by updated test cases, Go vet and coverage output.
- “Paketleri ve ilgili dört dosyayı kurdum/oluşturdum.” / “Veya bu noktadan sonrasında işi sana devredebilirim.” — supplied the project archive for frontend tests, verification and documentation.
