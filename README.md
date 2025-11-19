# Konyvtar API (Express + MySQL)

Ez a kis projekt egy egyszerű Express szerver, amely a `konyvtar` MySQL adatbázis `konyvek` tábláját használja.

## Követelmények

- Node.js (14+ ajánlott, de a projekt modern csomagokat használ)
- MySQL szerver
- PowerShell (Windows) vagy tetszőleges terminal

## Fájlok

- `index.js` — Express szerver, végpontok a `konyvek` tábla kezelésére
- `SQL.txt` — a `konyvtar` adatbázis és `konyvek` tábla létrehozásához szükséges SQL parancsok
- `package.json` — függőségek (express, mysql2, cors)

## Telepítés és indítás

1) Telepítsd a függőségeket a projekt könyvtárában:

```powershell
npm install
```

2) Hozd létre az adatbázist és a táblát MySQL-ben a `SQL.txt` tartalmával. Például PowerShellből (MySQL kliens telepítve és elérhető):

```powershell
# Jelentkezz be a MySQL-be (add meg a saját jelszavad, felhasználódat ha szükséges)
mysql -u root -p
# A MySQL promptban futtasd a SQL.txt tartalmát (vagy másold be):
SOURCE C:/Users/mszta/OneDrive/Desktop/2025.11.18/SQL.txt;
```

Megjegyzés: a fenti `SOURCE` útvonal a te munkakönyvtáradhoz igazítható.

3) Állítsd be (ha kell) az adatbázis-kapcsolati beállításokat a `index.js` fájlban (host, user, password, database). Alapértelmezésben `database: 'konyvtar'` van beállítva.

4) Indítsd el a szervert:

```powershell
node index.js
```

Ha minden rendben, a konzolon meg kell jelennie:

```
A szerver működik a 3000 porton.
```

## Végpontok (magyar aliasok)

A szerver a 3000-es porton fut. A fő végpontok (példák PowerShell `Invoke-RestMethod` használatával):

- Összes könyv lekérése:

```powershell
Invoke-RestMethod -Uri 'http://localhost:3000/konyvek' -Method Get
```

- Egy könyv lekérése id alapján (támogatott formátumok: `/konyvek/1` és `/konyvek/id1`):

```powershell
Invoke-RestMethod -Uri 'http://localhost:3000/konyvek/1' -Method Get
Invoke-RestMethod -Uri 'http://localhost:3000/konyvek/id1' -Method Get
```

- Új könyv létrehozása (JSON body):

```powershell
$body = @{cim='Teszt könyv'; oldalszam=120; elerheto=1; kiadas_datuma='2025-01-01'; tema='Ismeret'} | ConvertTo-Json
Invoke-RestMethod -Uri 'http://localhost:3000/konyvek' -Method Post -Body $body -ContentType 'application/json'
```

- Könyv törlése:

```powershell
Invoke-RestMethod -Uri 'http://localhost:3000/konyvek/1' -Method Delete
```

## Megjegyzések és hibakeresés

- Ha a szerver nem indul el, ellenőrizd az adatbázis-kapcsolatot. A `index.js` jelenleg `root` felhasználót és nincs jelszót feltételez; módosítsd a megfelelő hitelesítő adatokra.
- Ha `ER_ACCESS_DENIED_ERROR` vagy hasonló MySQL hiba jelenik meg, ellenőrizd a felhasználó/jelszó/hozzáférés beállításait.
- Ha a port foglalt, módosítsd a `port` változót `index.js`-ben.

## További javaslatok

- Környezeti változók használata az adatbázis-hitelesítéshez (pl. `dotenv`), hogy ne legyenek keményen kódolva.
- Egység- vagy integrációs tesztek hozzáadása a végpontokhoz.
- Hibakezelés és validáció kiterjesztése (pl. `express-validator`).

---

Ha szeretnéd, hozzáadok egy `start` scriptet a `package.json`-hoz (pl. `"start": "node index.js"`) és beállítom az alapértelmezett parancsot, illetve elindítom a szervert és lefuttatok egy gyors GET `/konyvek` tesztet helyetted.