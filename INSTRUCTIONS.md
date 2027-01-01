# Οδηγίες εγκατάστασης • GTA VI Greek 0.8.1

[Αρχική](README.md) · [Suspect Native](#suspect) · [Vodka Native](#native) · [Vodka Legacy](#legacy) · [Βοήθεια](#help) · [Αφαίρεση](#remove)

## Πριν ξεκινήσεις

1. Χρησιμοποίησε το δικό σου αντίγραφο του παιχνιδιού σε Windows x64, έκδοση 1.0.2.1, Story Mode.
2. Κλείσε το παιχνίδι. Αν χρησιμοποιείς Vodka Continued, δες **Settings → Graphics → Renderer**. Επίλεξε μόνο την ενότητα που αντιστοιχεί στον renderer σου.
3. [Κατέβασε το GTA6_Greek_All_Launchers_0.8.1.zip](https://github.com/itskudasai/GTA6-Greek/releases/download/v0.8.1/GTA6_Greek_All_Launchers_0.8.1.zip) και κάνε εξαγωγή σε προσωρινό φάκελο. Το **Code → Download ZIP** του GitHub περιλαμβάνει μόνο τον οδηγό και την ιστοσελίδα.
4. Φύλαξε αντίγραφο των αρχείων που θα αντικαταστήσεις, έξω από τον φάκελο του παιχνιδιού. Απενεργοποίησε άλλες μεταφράσεις.

> Αν η προστασία των Windows αποκλείσει αρχείο, σταμάτησε την εγκατάσταση. Διατήρησε την προστασία ενεργή και το αρχείο σε καραντίνα. Το VISE και το VFS είναι ξεχωριστές προϋποθέσεις για Native. Το `vise-vfs.asi` δεν διανέμεται στο ελληνικό ZIP.

<a id="suspect"></a>
## 01 · Suspect Native 3.2.0

Χρειάζεσαι ήδη λειτουργικό VISE και VFS στο Suspect.

1. Κλείσε τον launcher. Πάτησε **Win + R**, επικόλλησε `%LOCALAPPDATA%\Suspect\native\native` και πάτησε Enter. Στην τυπική εγκατάσταση θα δεις το `suspect_native.dll` και το `vise_core.dll`. Αν χρησιμοποιείς άλλη διαδρομή, βρες τον φάκελο που ενημερώνει το `vise.log` του Suspect.
2. Μετακίνησε τυχόν παλιά `GreekNative.asi`, `uk-extra.tsv` και `uk-fixes.tsv` εκτός του φακέλου plugins. Κράτησε χωριστά προσωπικές αλλαγές.
3. Από τον φάκελο **01 - Suspect Native (VISE)** άνοιξε το `INSTALL`. Συγχώνευσε τα `plugins` και `mods` με τους αντίστοιχους φακέλους του βήματος 1. Απόφυγε το Add mod για αυτό το πακέτο.
4. Συνέχισε στον [έλεγχο Native](#files).

**Αναβάθμιση από 0.7** — Αν η προηγούμενη εγκατάσταση λειτουργεί, μετακίνησε τα δύο παλιά TSV εκτός plugins και αντικατάστησε μόνο το `plugins/uk.bin`. Η γραμματοσειρά, το πρόσθετο και οι ρυθμίσεις του μένουν ίδια.

<a id="native"></a>
## 02 · Vodka Continued 1.1.5 Native

Δοκιμαστική έκδοση. Απαιτεί VISE με λειτουργικό VFS στην εγκατάσταση του Vodka, ακόμη και αν το έχεις ήδη στο Suspect.

1. Με κλειστό παιχνίδι, επίλεξε **Settings → Graphics → Renderer → Native**. Απενεργοποίησε το `gta6_arabic_fr.dll` στο Mods και έλεγξε τα ενεργά πρόσθετα στο **Mods → VISE**.
2. Εντόπισε τον ενεργό φάκελο με το `vise_core.dll` και το `vise.log` του Vodka. Κλείσε τον launcher. Μετακίνησε τυχόν `uk-extra.tsv` και `uk-fixes.tsv` εκτός plugins.
3. Από το **02 - Vodka Continued Native (VISE)** άνοιξε το `INSTALL`. Αντέγραψε τους δύο φακέλους `plugins` και `mods` στον φάκελο του βήματος 2.
4. Άνοιξε τον launcher. Στο **Mods → VISE** έλεγξε ότι το `ua_text.asi` είναι ενεργό για το προφίλ σου. Το Native mods είναι χωριστή ρύθμιση.

**Αναβάθμιση από 0.8 Native** — Με κλειστό παιχνίδι και launcher, κράτησε αντίγραφο και αντικατάστησε μόνο το `plugins/uk.bin` από το INSTALL του φακέλου 02.

<a id="files"></a>
### Έλεγχος αρχείων Native

Και στις δύο εγκαταστάσεις Native πρέπει να υπάρχουν οι τέσσερις διαδρομές κάτω από τον ενεργό φάκελο VISE.

```text
plugins/ua_text.asi
plugins/ua-text.ini
plugins/uk.bin
mods/stream/GreekFont/gfxfontlib_efigs.gfx
```

Τα ονόματα ua και uk προέρχονται από το πρόσθετο. Μην τα αλλάξεις. Η μετάφραση δεν χρειάζεται overlay. Αν θέλεις να κρύψεις το μενού του VISE, η ρύθμιση είναι `enable_overlay = false` στο `vise.ini`.

<a id="legacy"></a>
## 03 · Vodka Continued 1.1.5 Legacy

Η έκδοση με DLL δεν απαιτεί VISE.

1. Επίλεξε **Settings → Graphics → Renderer → Legacy**. Αν έρχεσαι από Native, απενεργοποίησε το `ua_text.asi` και μετακίνησε εκτός mods/stream το `GreekFont/gfxfontlib_efigs.gfx` του ελληνικού πακέτου.
2. Στο **Mods → Folders → Open folder** βρες τον φάκελο `mods` δίπλα στο `vodka-continued.exe`. Κλείσε τον launcher.
3. Από **03 - Vodka Continued Legacy (DLL)** άνοιξε το `INSTALL/mods`. Αντέγραψε και τα τέσσερα αρχεία απευθείας στο mods. Μη δημιουργήσεις δεύτερο mods μέσα του.

```text
mods/gta6_arabic_fr.dll
mods/gta6_arabic_fr.ini
mods/greek_text.bin
mods/greek_font.bin
```

4. Άνοιξε τον launcher και ενεργοποίησε το `gta6_arabic_fr.dll` στο Mods. Τα ονόματα arabic και fr είναι τα αρχικά ονόματα του πρόσθετου και πρέπει να παραμείνουν ίδια.

**Αναβάθμιση από 0.8 Legacy** — Αντικατάστησε μόνο το `mods/greek_text.bin` από το INSTALL του φακέλου 03, αφού κρατήσεις αντίγραφο.

<a id="help"></a>
## Πρώτη εκκίνηση και βοήθεια

Άνοιξε το Story Mode σε English με ενεργούς υπότιτλους. Δες αν στο μενού εμφανίζονται «ΜΕΓΕΘΟΣ ΚΕΙΜΕΝΟΥ ΜΕΝΟΥ» και «Μικρό (προεπιλογή)». Δοκίμασε επίσης έναν διάλογο.

| Σύμπτωμα | Έλεγχος |
| --- | --- |
| Αγγλικά στο Native | Έλεγξε αν ενημερώθηκε το `vise.log` στην τελευταία εκκίνηση. Αναζήτησε `ua-text` και `562989 strings loaded`. |
| Αγγλικά στο Legacy | Έλεγξε renderer, ενεργό προφίλ και System → Logs. Στο `gta6_arabic_fr.log`, αν υπάρχει, αναζήτησε σφάλματα φόρτωσης του πακέτου. |
| Κουτάκια ή ξένοι χαρακτήρες | Σε Native έλεγξε τη θέση του αρχείου GFX, το VFS και τις ρυθμίσεις `enable_stream_overrides = true` και `stream_dir = mods/stream` στο vise-vfs.ini. Σε Legacy έλεγξε το greek_font.bin δίπλα στο DLL. |
| Παλιά ονόματα | Έλεγξε αν φορτώνεται παλιότερο uk-extra.tsv ή uk-fixes.tsv από το plugins. |
| Το παιχνίδι κλείνει | Απενεργοποίησε τη μετάφραση και επανάφερε τα αντίγραφα πριν δοκιμάσεις άλλη έκδοση. |

<a id="refresh"></a>
## Ενημέρωση από την πρώτη 0.8.1

Κλείσε το παιχνίδι και τον launcher. Κράτησε αντίγραφο του παλιού αρχείου κειμένου εκτός του παιχνιδιού. Από το νέο ZIP αντέγραψε μόνο το αρχείο που αντιστοιχεί στην υπάρχουσα εγκατάστασή σου.

- **Suspect Native ή Vodka Native** — Από τον φάκελο 01 ή 02 αντίστοιχα, αντικατάστησε το `plugins/uk.bin` με το `INSTALL/plugins/uk.bin`.
- **Vodka Legacy** — Από τον φάκελο 03, αντικατάστησε το `mods/greek_text.bin` με το `INSTALL/mods/greek_text.bin`.

Οι γραμματοσειρές και τα πρόσθετα παραμένουν ίδια. Ο [έλεγχος ZIP στην ιστοσελίδα](https://itskudasai.github.io/GTA6-Greek/#verify) ξεχωρίζει τα δύο πακέτα.

<a id="verify"></a>
## Τοπικός έλεγχος ZIP

Άνοιξε PowerShell στον φάκελο του αρχικού ZIP και εκτέλεσε την παρακάτω εντολή.

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath ".\GTA6_Greek_All_Launchers_0.8.1.zip"
```

Σύγκρινε το αποτέλεσμα με την τιμή στο [README](README.md). Η σύγκριση αφορά μόνο το ενιαίο ZIP και επιβεβαιώνει ταύτιση αρχείων. Δεν αποτελεί έλεγχο για κακόβουλο λογισμικό.

<a id="remove"></a>
## Αφαίρεση

Κλείσε το παιχνίδι και τον launcher. Αφαίρεσε μόνο τα τέσσερα αρχεία του αντίστοιχου INSTALL που πρόσθεσες. Επανάφερε τα αντίγραφα που κράτησες. Μη διαγράψεις ολόκληρους τους φακέλους mods ή plugins.
