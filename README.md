# Cântece de Chitară

Cântece cu acorduri pentru foc de tabără. E o aplicație web pe care o instalezi pe iPhone sau Android din browser și care merge și fără semnal. Cântecele stau într-un tabel Google comun.

## Ce e în proiect

| Fișier | Rol |
|---|---|
| `index.html` | Aplicația: bibliotecă, încărcare, modul de cântat |
| `config.js` | Adresa tabelului Google (o completezi la pasul 2) |
| `manifest.webmanifest`, `icons/` | Numele și iconița aplicației instalate |
| `sw.js` | Ține aplicația pe telefon, ca să meargă offline |
| `google-apps-script/Code.gs` | Scriptul care leagă aplicația de tabel |

## Instalare: 3 pași, cam 15 minute

### 1. Tabelul Google și scriptul
1. Deschide https://sheets.new și numește tabelul „Cântece de Chitară”.
2. Din meniu: **Extensii → Apps Script**. Șterge ce e scris acolo și lipește tot conținutul din `google-apps-script/Code.gs`.
3. Pe rândul `const CHEIE = "schimba-ma";` pune codul grupului. E codul pe care îl vor cere aplicația și prietenii tăi când adaugă cântece. Salvează (iconița de dischetă).
4. Sus dreapta: **Implementează → Implementare nouă**. La roata dințată alege **Aplicație web**.
   - Execută ca: **Eu**
   - Cine are acces: **Oricine**
5. Apasă **Implementează** și autorizează cu contul tău. Google va spune că „aplicația nu e verificată”, pentru că e scriptul tău. Alege **Avansat → Accesează Cântece de Chitară (nesigur)**.
6. Copiază **adresa aplicației web**, cea care se termină în `/exec`.

Foaia „Cantece” se creează singură la primul acces.

### 2. GitHub Pages
1. Pe github.com: **New repository**, numele `cantece-de-chitara`, **Public**, Create.
2. Apasă **uploading an existing file** și trage în pagină toate fișierele și folderul `icons`. Folderul `google-apps-script` nu e necesar. Apoi **Commit changes**.
3. Deschide `config.js` în GitHub, apasă creionul (Edit) și lipește adresa `/exec` între ghilimele la `api: ""`. Commit.
4. **Settings → Pages**. La Source alege **Deploy from a branch**, branch **main**, folder **/ (root)**, apoi Save.
5. După 1–2 minute, aplicația e la `https://NUMELE-TAU.github.io/cantece-de-chitara/`.

### 3. Pe iPhone
Deschide linkul în **Safari**, apasă **Partajează → Adaugă pe ecranul principal**. Se deschide pe tot ecranul, cu iconiță proprie.

Pe Android: Chrome → meniul ⋮ → **Instalează aplicația**.

## Prietenii
Le trimiți linkul. Pot citi și cânta fără niciun cont. Ca să adauge sau să modifice cântece, aplicația le cere o dată codul grupului.

## Bine de știut
- **Offline:** aplicația și ultimele cântece descărcate merg fără semnal. Adăugarea cere internet.
- **Editare din tabel:** poți corecta cântece direct în tabelul Google. Coloana `body` e textul în format ChordPro (`[Am]Pe-un [C]picior de plai`).
- **Backup:** tabelul are istoric de versiuni (Fișier → Istoricul versiunilor).
- **Dacă modifici `Code.gs`:** Implementează → Gestionează implementările → creion → Versiune: **Versiune nouă**. Adresa rămâne aceeași.
- **După o modificare a aplicației pe GitHub:** închide și redeschide aplicația de două ori ca să apară versiunea nouă. Prima deschidere o descarcă, a doua o afișează.
