# Mini-frontend pentru JSONPlaceholder

1. **API:** `https://jsonplaceholder.typicode.com/posts`.
2. Proiectul folosește HTML semantic, CSS și JavaScript vanilla.
3. La încărcare, aplicația execută `GET /posts` și afișează postările.
4. Formularul trimite `POST /posts` cu `Content-Type: application/json`.
5. Datele trimise sunt construite din `FormData` și convertite cu `JSON.stringify`.
6. După răspunsul `201`, postarea primită este adăugată local, fără un nou GET.
7. JSONPlaceholder permite POST demonstrativ; postarea nu este salvată permanent.
8. CORS: API-ul JSONPlaceholder permite cereri cross-origin; nu este necesar proxy.
9. `200` este tratat ca răspuns GET reușit, iar `201` ca creare reușită.
10. Pentru răspunsuri non-2xx verificăm `response.ok`; erorile HTTP și de rețea sunt afișate separat.
