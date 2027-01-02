# Πώς εγκαθιστώ το GTA VI Greek 0.8.2;

**Ελληνική μετάφραση από Kudasai** · Windows x64 / Linux x86-64 · Story Mode 1.0.2.1

[Έχω ήδη τη μετάφραση](#refresh) · [Κατέβασα τον installer](#installer) · [Χρειάζομαι βοήθεια](#help) · [Αφαίρεση](#remove)

## Διάλεξε τον launcher σου

| Πώς παίζεις; | Λήψη και οδηγίες |
| --- | --- |
| Suspect, Tequila ή Vodka Continued στα Windows | [Βασικό ZIP και οδηγίες](#windows) |
| Coroq στα Windows | [Ξεχωριστό ZIP Coroq και οδηγίες](#coroq) |
| PengVIn Native Linux (ELF) | [ZIP Native και οδηγίες](#linux-native) |
| PengVIn μέσω Proton ή Wine (.exe) | [ZIP Proton/Wine και οδηγίες](#linux-proton) |

Κάθε ZIP περιέχει την πλήρη μετάφραση της 0.8.2 — δεν χρειάζεται να κατεβάσεις και το βασικό ZIP. Το AutoSetup προορίζεται μόνο για Suspect και Vodka Continued στα Windows.

<a id="windows"></a>

## Κατέβασε τη μετάφραση για Suspect, Tequila ή Vodka

1. Πάτησε **[⬇ Λήψη ZIP μετάφρασης · 47,2 MB](https://github.com/itskudasai/GTA6-Greek/releases/download/v0.8.2/GTA6_Greek_All_Launchers_0.8.2.zip)**. Το **Code → Download ZIP** περιέχει τα αρχεία του site.
2. Στις **Λήψεις**, κάνε δεξί κλικ στο `GTA6_Greek_All_Launchers_0.8.2.zip` → **Εξαγωγή όλων** → **Εξαγωγή**.
3. Στο παράθυρο που ανοίγει θα δεις τους φακέλους **01**, **02** και **03**. Διάλεξε μόνο αυτόν που ταιριάζει στον launcher σου.

Στο **Vodka Continued** άνοιξε **Settings → Graphics → Renderer** για να δεις αν χρησιμοποιείς **Native** ή **Legacy**. Δεν χρειάζεται να αλλάξεις ρύθμιση.

| Αν χρησιμοποιείς | Άνοιξε τον φάκελο | Συνέχισε εδώ |
| --- | --- | --- |
| Suspect Native ή Tequila Native | **01** (Suspect) | [Οδηγίες Native](#native) |
| Vodka Continued Native | **02** | [Οδηγίες Native](#native) |
| Vodka Continued Legacy | **03** | [Οδηγίες Legacy](#legacy) |

**Εναλλακτικά**, ο [installer για Windows (Beta)](#installer) περιλαμβάνει το ίδιο mod. Αν τον επιλέξεις, παράλειψε τη χειροκίνητη εγκατάσταση.

> Αν τα Windows αποκλείσουν κάποιο αρχείο, σταμάτησε την εγκατάσταση. Κράτησε την προστασία ενεργή και το αρχείο σε καραντίνα.

<a id="suspect"></a>
<a id="native"></a>

## Native · Suspect, Tequila και Vodka Continued

Θα χρειαστείς δύο παράθυρα στην Εξερεύνηση αρχείων. Στο πρώτο θα βρεις τη μετάφραση. Στο δεύτερο θα την εγκαταστήσεις.

### 1. Άνοιξε τον φάκελο της μετάφρασης

- **Suspect Native ή Tequila Native** → `01 - Suspect Native (VISE)` → `INSTALL`
- **Vodka Continued Native 1.1.5** (δοκιμαστικό) → `02 - Vodka Continued Native (VISE)` → `INSTALL`

Μέσα στο `INSTALL` θα δεις **`plugins` και `mods`**. Άφησε αυτό το παράθυρο ανοιχτό.

### 2. Βρες πού θα βάλεις τα αρχεία

**Tequila Native** — Άνοιξε τον φάκελο του Tequila και μετά τον `native`. Αν το Tequila είναι στην επιφάνεια εργασίας, η διαδρομή είναι `Desktop\Tequila\native`. Εδώ θα μπουν δίπλα δίπλα οι φάκελοι `plugins` και `mods`. Αν βρίσκεσαι ήδη σε έναν από τους δύο, πάτησε **Alt + ↑** μία φορά.

**Suspect** — Πάτησε **Win + R**, επικόλλησε την παρακάτω διαδρομή και πάτησε **Enter**. Θα πρέπει να βλέπεις το `suspect_native.dll`.

```text
%LOCALAPPDATA%\Suspect\native\native
```

**Vodka Continued** — Πάτησε **Mods → Folders → Open folder**. Από το `mods` πάτησε **Alt + ↑** μία φορά. Θα πρέπει να βλέπεις το `vodka-continued.exe`.

Απενεργοποίησε τυχόν άλλη μετάφραση. Κλείσε το παιχνίδι και τον launcher, αφήνοντας τους δύο φακέλους ανοιχτούς.

<a id="vise"></a>

### 3. Έλεγξε αν έχεις VISE και VFS

Στο δεύτερο παράθυρο έλεγξε αν υπάρχουν και τα δύο αρχεία. Αν μπεις στο `plugins` για τον έλεγχο, γύρισε μετά ένα επίπεδο πάνω με **Alt + ↑**.

- `vise_core.dll`
- `plugins\vise-vfs.asi` (για την ελληνική γραμματοσειρά)

**Τα βρήκες και τα δύο;** [Συνέχισε στο βήμα 4](#copy-native).

<details>
<summary><strong>Λείπει ένα από τα δύο αρχεία; Πάτησε εδώ για εγκατάσταση VISE και VFS.</strong></summary>

Το VISE και το VFS εγκαθίστανται χωριστά για κάθε launcher.

[![Κατέβασε το VISE](docs/vise-download.svg)](https://github.com/letilav0/VISE/releases/latest)

1. Στα **Assets** επίλεξε **VISE for Windows** (Windows x64 Runner Bundle).
2. Κάνε **Εξαγωγή όλων** στο ZIP του VISE και άνοιξε το `Install-VISE.cmd`.
3. Διάλεξε τον launcher με τη διαδρομή του βήματος 2. Στο Vodka αναζήτησε το `vodka-continued.exe`. Αν δεν αναγνωρίζεις τη διαδρομή, [ζήτησε βοήθεια](#support).
4. Έλεγξε ξανά τα δύο αρχεία. Αν τα Windows απέκλεισαν κάποιο, σταμάτησε και άφησέ το σε καραντίνα.

Δεν χρειάζεται φάκελος με όνομα `VISE`. Αν άλλαξες διαδρομή εγκατάστασης, έλεγξε ποιο `vise.log` ενημερώνεται όταν ξεκινά το παιχνίδι.

</details>

<a id="copy-native"></a>

### 4. Αντέγραψε τους δύο φακέλους

Αν έχεις παλιότερη μετάφραση, δες πρώτα την [ενημέρωση](#refresh). Κράτησε αντίγραφα πριν αντικαταστήσεις αρχεία.

1. **Αντιγραφή** — Στο `INSTALL` επίλεξε μαζί τα **`plugins` και `mods`**. Πάτησε **Ctrl + C**.
2. **Επικόλληση** — Στο δεύτερο παράθυρο, δίπλα στο **`vise_core.dll`**, πάτησε **Ctrl + V**. Αν τα Windows ζητήσουν συγχώνευση φακέλων, επίλεξε **Ναι**.

Μην αντιγράψεις ολόκληρο το `INSTALL` και μην πατήσεις **Add mod**.

<a id="files"></a>

<details>
<summary>Πώς ελέγχω αν μπήκαν όλα στη σωστή θέση;</summary>

Στον φάκελο του βήματος 2 θα πρέπει να υπάρχουν τα παρακάτω. Τα δύο πρώτα είναι του VISE και τα υπόλοιπα τέσσερα της μετάφρασης. Αν βλέπεις `mods\mods` ή `plugins\plugins`, έκανες επικόλληση ένα επίπεδο πιο μέσα.

```text
vise_core.dll
plugins\vise-vfs.asi
plugins\greek_text.asi
plugins\greekVI.ini
plugins\gr.bin
mods\stream\GreekFont\gfxfontlib_efigs.gfx
```

Η μετάφραση λειτουργεί χωρίς overlay. Αν θέλεις να κρύψεις το μενού του VISE, η ρύθμιση στο `vise.ini` είναι `enable_overlay = false`.

</details>

### 5. Ενεργοποίησε τη μετάφραση

Άνοιξε ξανά τον launcher. Στο VISE έλεγξε ότι τα **`greek_text.asi`** και **`vise-vfs.asi`** είναι ενεργά στο προφίλ σου. Στο Vodka θα τα βρεις στο **Mods → VISE**.

**Τελευταίο βήμα** → [Έλεγχος στο παιχνίδι](#help)

---

<a id="legacy"></a>

## Legacy · Vodka Continued (03)

Για το **Vodka Continued 1.1.5 με Legacy** αρκούν τέσσερα αρχεία. Δεν χρειάζεσαι VISE ή VFS.

1. Στο **Settings → Graphics → Renderer** βεβαιώσου ότι γράφει **Legacy**. Απενεργοποίησε τυχόν άλλη μετάφραση. Αν αλλάζεις από Native, δες πρώτα την [αλλαγή έκδοσης](#switch).
2. Πάτησε **Mods → Folders → Open folder**. Άφησε ανοιχτό το παράθυρο του **`mods`** και κλείσε το παιχνίδι και τον launcher.
3. Στη μετάφραση που αποσυμπίεσες άνοιξε `03 - Vodka Continued Legacy (DLL)` → `INSTALL` → `mods`.
4. Αν στο παιχνίδι υπάρχουν ήδη αρχεία με τα ίδια ονόματα, φύλαξε αντίγραφα εκτός παιχνιδιού. Μετά επίλεξε τα **τέσσερα αρχεία** από το βήμα 3 και πάτησε **Ctrl + C**.
5. Στο `mods` που άνοιξες στο βήμα 2 πάτησε **Ctrl + V**. Τα αρχεία πρέπει να φαίνονται αμέσως, χωρίς δεύτερο φάκελο `mods`.

```text
gta6_greek_mod.dll
gta6_greek_mod.ini
greek_text.bin
greek_font.bin
```

Άνοιξε ξανά το Vodka. Στο **Mods** κάνε ανανέωση αν χρειάζεται και ενεργοποίησε το **`gta6_greek_mod.dll`** στο προφίλ σου.

**Τελευταίο βήμα** → [Έλεγχος στο παιχνίδι](#help)

---

<a id="coroq"></a>

## Coroq · Windows (Beta)

**[⬇ Κατέβασε το ZIP για Coroq](https://github.com/itskudasai/GTA6-Greek/releases/download/v0.8.2/GTA6-Greek-Coroq-0.8.2-Beta.zip)** · 15,6 MB

Δοκιμάστηκε επιτυχώς από τον δημιουργό με **VISE-Kelvaroq 1.3.0**. Περιέχει και τις 562.989 μεταφράσεις και τον ειδικό loader γραμματοσειράς. Δεν τροποποιεί τα αρχικά RPF και δεν απαιτεί overlay.

1. Κατέβασε το [VISE-Kelvaroq 1.3.0 Windows x64](https://github.com/letilav0/VISE/releases/tag/v1.3.0) (Assets → `VISE-Kelvaroq-1.3.0-windows-x64.zip`). Κάνε εξαγωγή σε ξεχωριστό φάκελο. Αν το έχεις ήδη, χρησιμοποίησε τον υπάρχοντα φάκελο.
2. Κλείσε το παιχνίδι και το Coroq. Άνοιξε τον φάκελο του VISE, εκεί όπου βρίσκεται το **`vise_kelvaroq_hook.dll`**. Αυτός είναι ο σωστός προορισμός, όχι ο γενικός φάκελος του παιχνιδιού ή του Coroq.
3. Κάνε εξαγωγή του ελληνικού ZIP και άνοιξε `INSTALL/plugins`. Αντέγραψε τα τέσσερα αρχεία **μέσα στον υπάρχοντα φάκελο `plugins` του VISE** (κράτησε αντίγραφα των παλιών).
4. Αν είχες δοκιμάσει άλλη ελληνική γραμματοσειρά, μετακίνησε μόνο τα προηγούμενα ελληνικά αρχεία `gfxfontlib_efigs.gfx` από `mods/stream/GreekFont`, `mods/g` ή παλιό ελληνικό πακέτο εκτός VISE. Μην πειράξεις άλλα mods ή τα RPF.
5. Στο `vise.ini` του VISE έλεγξε ότι υπάρχει `enable_plugin_watch = false`. Μην χρησιμοποιείς άλλα mods που αλλάζουν DirectStorage/VFS στην πρώτη δοκιμή ή το Legacy DLL.
6. Άνοιξε το Coroq → **Mods → Add a script hook** και επίλεξε το `vise_kelvaroq_hook.dll` από τον φάκελο του VISE. Αν είναι ήδη καταχωρισμένο, δεν χρειάζεται δεύτερη καταχώριση.
7. Μπες στο Story Mode με γλώσσα **English** και ενεργούς υπότιτλους.

**Τελική θέση των αρχείων:**

```text
VISE-Kelvaroq/
  vise_kelvaroq_hook.dll
  vise.ini
  plugins/
    greek_font.asi
    greek_text.asi
    greekVI.ini
    gr.bin
```

Αν βλέπεις αγγλικά ή κουτάκια, στείλε το πρόσφατο `vise.log` από τον φάκελο του VISE στο [Discord](#support). Αναζήτησε `562989 strings loaded` και `GreekVI Font: all 15/15 distinct font chunks served`. Αν η προστασία των Windows αποκλείσει αρχείο, σταμάτησε χωρίς να την απενεργοποιήσεις.

---

<a id="linux"></a>
<a id="linux-native"></a>

## PengVIn · Native Linux (πειραματικό)

**[⬇ Κατέβασε το ZIP για Native Linux](https://github.com/itskudasai/GTA6-Greek/releases/download/v0.8.2/GTA6-Greek-PengVIn-Native-Linux-0.8.2-Full.zip)** · 15,6 MB

Για Linux x86-64, PengVIn native ELF, mod ABI 1.6 ή νεότερο και build παιχνιδιού 1.0.2.1. Περιλαμβάνει το native `libgreek.so`, τη βάση με όλες τις 562.989 εγγραφές και τη γραμματοσειρά. **Δεν έχει επιβεβαιωθεί μέσα στο πραγματικό παιχνίδι**, ούτε η ακριβής διαδρομή VFS ή η εμφάνιση της γραμματοσειράς. Μην χρησιμοποιήσεις αυτό το πακέτο σε Windows/Proton.

1. Κλείσε το παιχνίδι. Κράτησε αντίγραφα των ρυθμίσεων και saves. Στο PengVIn → **Mods → Browse → pengvin-community-mods** εγκατέστησε ή ενεργοποίησε το συμβατό port **VISE/VFS για PengVIn**.
2. Κάνε εξαγωγή του ελληνικού ZIP. Από το PengVIn → Mods εντόπισε τον ενεργό φάκελο mods. Αντέγραψε εκεί **ολόκληρο τον φάκελο `greek-language`** (όχι τους φακέλους source ή font-install). Παράδειγμα: `~/.local/share/PengVIn/mods/greek-language/`.
3. Για τη γραμματοσειρά, ο φάκελος `font-install/mods/stream/GreekFont` του ZIP πρέπει να αντιγραφεί στο **`mods/stream/GreekFont` του ενεργού VISE VFS**. Η ακριβής ρίζα του VFS διαφέρει ανά εγκατάσταση και δεν έχει επαληθευτεί. Εντόπισε τη διαδρομή από τις ρυθμίσεις ή το log του VFS. Αν δεν τη βρίσκεις, μην μαντέψεις ούτε τροποποιήσεις RPF: στείλε εικόνα από τους φακέλους στο [Discord](#support).
4. Ενεργοποίησε **Greek Language** και VISE στο Mods. Το `settings.txt` περιέχει ήδη `mode=full`. Μπες στο Story Mode με γλώσσα English και ενεργούς υπότιτλους.

```text
<ενεργός φάκελος mods PengVIn>/greek-language/
  mod.toml
  libgreek.so
  gr.bin
  settings.txt
  credits/
<ενεργή ρίζα VFS>/mods/stream/GreekFont/gfxfontlib_efigs.gfx
```

Αν εμφανίζονται αγγλικά ή κουτάκια, στείλε το `.pengvin/logs/greek-language.log` (συνήθως στον ενεργό φάκελο mods) και το log VFS. Μην φορτώνεις παράλληλα το Windows `.asi` ή δεύτερη μετάφραση. Για διάγνωση υπάρχει και `mode=menu` για 44 κλειδιά, αλλά το ZIP έχει προεπιλογή πλήρους μετάφρασης.

---

<a id="linux-proton"></a>

## PengVIn · Linux μέσω Proton / Wine (πειραματικό)

**[⬇ Κατέβασε το ZIP για Proton/Wine](https://github.com/itskudasai/GTA6-Greek/releases/download/v0.8.2/GTA6-Greek-PengVIn-Proton-0.8.2.zip)** · 16,5 MB

Αφορά **Windows runner (.exe)** που τρέχει μέσω Proton ή Wine, όχι το native Linux ELF. Αν το `run.sh` εκκινεί π.χ. `victory.exe` ή `pengvin.exe`, συνέχισε εδώ. Αν εκκινεί απευθείας Linux executable, πήγαινε στον [οδηγό Native Linux](#linux-native).

1. Κλείσε το παιχνίδι. Στον φάκελο του ενεργού `.exe` χρειάζεσαι `vise_core.dll` και `plugins/vise-vfs.asi`. Αν λείπουν, κατέβασε το [VISE Windows Runner Bundle](https://github.com/letilav0/VISE/releases/latest) και ακολούθησε το [Option A: PengVIn via Proton / Wine](https://github.com/letilav0/VISE/blob/main/docs/linux-runner-guide.md) για το `Install-VISE.sh` και την εκκίνηση με VISE.
2. Κάνε εξαγωγή του ελληνικού ZIP. **Χειροκίνητα:** αντέγραψε τους δύο φακέλους `plugins` και `mods` μέσα από το `INSTALL` δίπλα στο ενεργό `.exe`, με συγχώνευση των υπαρχόντων φακέλων. Κράτησε αντίγραφα.
3. **Εναλλακτικά:** αν έχεις Python 3.8+, άνοιξε τερματικό στον αποσυμπιεσμένο φάκελο και εκτέλεσε `bash Install.sh`. Δώσε τη διαδρομή του PengVIn/runner και έλεγξε τον προορισμό πριν επιβεβαιώσεις. Δεν χρειάζεται sudo.
4. Άνοιξε το παιχνίδι από τον ίδιο runner με ενεργό VISE. Επίλεξε English και υπότιτλους.

```text
plugins/greek_text.asi
plugins/greekVI.ini
plugins/gr.bin
mods/stream/GreekFont/gfxfontlib_efigs.gfx
```

Αν κάτι δεν λειτουργεί, στείλε το πιο πρόσφατο `vise.log` στο [Discord](#support). Αν βλέπεις κουτάκια, έλεγξε το VFS και την τελευταία διαδρομή. Η έκδοση μέσω Proton/Wine δεν έχει δοκιμαστεί μέσα στο παιχνίδι.

---

<a id="installer"></a>

## Αυτόματη εγκατάσταση · AutoSetup (Beta)

Για Coroq και Linux χρησιμοποίησε τα αντίστοιχα ξεχωριστά ZIP. Για **Tequila** χρησιμοποίησε το [ZIP και τον κοινό οδηγό Native](#native). Το AutoSetup αφορά Suspect και Vodka Continued.

**[⬇ Κατέβασε τον installer · 47,5 MB](https://github.com/itskudasai/GTA6-Greek/releases/download/v0.8.2/GTA6-Greek-AutoSetup-0.8.2.zip)**. Περιέχει ολόκληρο το mod. Δεν χρειάζεται να κατεβάσεις και το ZIP της χειροκίνητης εγκατάστασης.

Για Windows 10/11 x64 με .NET Framework 4.8. Ο installer είναι δοκιμαστικός, χωρίς ψηφιακή υπογραφή, και δεν έχει δοκιμαστεί σε πραγματικό περιβάλλον Windows.

1. Κάνε δεξί κλικ στο `GTA6-Greek-AutoSetup-0.8.2.zip` → **Εξαγωγή όλων**.
2. Άνοιξε το `GTA6-Greek-AutoSetup-0.8.2.exe`. Έλεγξε ότι βρήκε τον σωστό launcher, φάκελο και renderer. Στο Vodka σύγκρινε την επιλογή με το **Settings → Graphics → Renderer**.
3. Κλείσε το παιχνίδι και τον launcher. Πάτησε το κουμπί εγκατάστασης. Αν γράφει **Εγκατάσταση μετάφρασης και VISE / VFS**, θα κατεβάσει και το πακέτο VISE 1.2.6 (20,9 MB). Σε αυτή την περίπτωση χρειάζεσαι σύνδεση στο διαδίκτυο.
4. Άνοιξε τον launcher. Στο **Native** έλεγξε ότι είναι ενεργά τα `greek_text.asi` και `vise-vfs.asi`. Στο **Legacy** ενεργοποίησε το `gta6_greek_mod.dll` από το **Mods**.

<details>
<summary>Ο installer δεν βρίσκει τον launcher ή σταματά πριν ολοκληρωθεί</summary>

- **Suspect** — Διάλεξε τον φάκελο με το `suspect_native.dll`. Η συνηθισμένη διαδρομή είναι `%LOCALAPPDATA%\Suspect\native\native`.
- **Vodka Continued** — Σύρε το `vodka-continued.exe` στο παράθυρο του installer ή άνοιξε το Vodka και πάτησε **Νέα αναζήτηση**. Κλείσε το Vodka πριν την εγκατάσταση.
- Αν υπάρχουν ήδη και τα δύο αρχεία του VISE και του VFS, ο installer τα διατηρεί. Δεν ενεργοποιεί αυτόματα απενεργοποιημένο VFS.
- Αν εντοπιστεί ασύμβατη έκδοση, σχετική ανίχνευση του Defender ή αδυναμία ελέγχου του ιστορικού του, η αυτόματη εγκατάσταση VISE σταματά. Άφησε την προστασία ενεργή και τυχόν αποκλεισμένα αρχεία σε καραντίνα.

</details>

<a id="help"></a>

## Έλεγχος στο παιχνίδι

Άνοιξε το **Story Mode**, άφησε τη γλώσσα στο **English** και ενεργοποίησε τους υπότιτλους. Στο μενού αναζήτησε το «ΜΕΓΕΘΟΣ ΚΕΙΜΕΝΟΥ ΜΕΝΟΥ». Αν το μενού και οι υπότιτλοι ενός διαλόγου εμφανίζονται στα ελληνικά, **είσαι έτοιμος**.

| Τι βλέπω; | Τι να ελέγξω πρώτα |
| --- | --- |
| Όλα αγγλικά στο Native | Είναι ενεργά το VISE και το `greek_text.asi`; Δες τις [θέσεις των αρχείων](#files). |
| Όλα αγγλικά στο Legacy | Έχεις επιλέξει Legacy; Είναι ενεργό το `gta6_greek_mod.dll` στο **Mods**; Έλεγξε μήπως έχεις `mods\mods`. |
| Κουτάκια αντί για γράμματα | [Έλεγξε την ελληνική γραμματοσειρά](#squares). |
| Παλιές μεταφράσεις ή ονόματα | Έλεγξε για παλιά αρχεία `.tsv` της μετάφρασης στο `plugins`. |
| Βλέπω μόνο τον φάκελο `docs` και αρχεία Markdown | Κατέβασες τα αρχεία του site. [Πάρε το ZIP της μετάφρασης](https://github.com/itskudasai/GTA6-Greek/releases/download/v0.8.2/GTA6_Greek_All_Launchers_0.8.2.zip). |
| Το παιχνίδι κλείνει | [Απενεργοποίησε τη μετάφραση και επανάφερε το αντίγραφο ασφαλείας](#remove). |
| Τα Windows αποκλείουν αρχείο | Σταμάτησε την εγκατάσταση. Άφησε το αρχείο σε καραντίνα και την προστασία ενεργή. |

<details>
<summary>Εξακολουθώ να βλέπω αγγλικά. Πού θα βρω τις καταγραφές;</summary>

- **Coroq** — Δες το `vise.log` στον φάκελο VISE-Kelvaroq και τον [ειδικό οδηγό](#coroq).
- **Linux** — Δες το log του [Native PengVIn](#linux-native) ή του [Proton/Wine](#linux-proton).
- **Native Windows** — Άνοιξε το παιχνίδι από τον launcher σου. Στον φάκελο εγκατάστασης δες αν ενημερώθηκε το `vise.log`. Αναζήτησε `GreekVI` και `562989 strings loaded`.
- **Legacy** — Έλεγξε το **System → Logs** και το `gta6_greek_mod.log` στον φάκελο `mods`, αν υπάρχει.

</details>

<a id="support"></a>

**Χρειάζεσαι βοήθεια;** [Μπες στο Kudasai Subs στο Discord](https://discord.gg/dMYDppXhms). Γράψε ποιον launcher χρησιμοποιείς, αν έχεις Native ή Legacy και σε ποιο βήμα κόλλησες. Κρύψε τα προσωπικά σου στοιχεία πριν στείλεις εικόνα.

<a id="squares"></a>

### Βλέπω κουτάκια αντί για ελληνικά

Αν βλέπεις κουτάκια, συνήθως έχει φορτώσει η μετάφραση αλλά λείπει η γραμματοσειρά.

- **Coroq** — Χρειάζεται το `greek_font.asi` στο VISE-Kelvaroq και το μήνυμα 15/15 στο log. Δες τον [ειδικό οδηγό](#coroq).
- **Linux** — Ακολούθησε το βήμα της γραμματοσειράς για [Native PengVIn](#linux-native) ή [Proton/Wine](#linux-proton).
- **Native Windows** — Έλεγξε ότι το `plugins\vise-vfs.asi` είναι ενεργό και ότι υπάρχει το `mods\stream\GreekFont\gfxfontlib_efigs.gfx` στον ίδιο φάκελο εγκατάστασης. Αν λείπει το πρόσθετο, δες το [βήμα για VISE και VFS](#vise).
- **Legacy** — Έλεγξε ότι το `greek_font.bin` είναι δίπλα στο `gta6_greek_mod.dll`. Και τα τέσσερα αρχεία πρέπει να είναι της ίδιας έκδοσης.

<details>
<summary>Native · Έχω και τα δύο αρχεία αλλά συνεχίζω να βλέπω κουτάκια</summary>

Έλεγξε μήπως τα αρχεία βρίσκονται σε `INSTALL\mods` ή `mods\mods`. Το `vise-vfs.ini` είναι προαιρετικό. Αν υπάρχει, σύγκρινε την ενότητα `[vfs]` με τις παρακάτω τιμές.

```ini
[vfs]
enabled = true
mods_dir = mods
enable_stream_overrides = true
stream_dir = mods/stream
```

Ξεκίνα ξανά το παιχνίδι. Έλεγξε το πιο πρόσφατο `vise.log` για μηνύματα του VFS και του GreekVI. Δες και τις [οδηγίες VFS](https://github.com/letilav0/VISE/blob/main/plugins/vise-vfs/README.md).

</details>

<a id="refresh"></a>

## Ενημέρωση από προηγούμενη έκδοση

Αν μεταβαίνεις σε Coroq ή Linux, ακολούθησε τον αντίστοιχο ξεχωριστό οδηγό: [Coroq](#coroq) · [Native Linux](#linux-native) · [Proton/Wine](#linux-proton).

**Έχεις ήδη περάσει τις 4.344 διορθώσεις της 0.8.1;** Έχεις τα ίδια κείμενα με την 0.8.2. Δεν χρειάζεται άλλη εγκατάσταση.

**Έχεις την αρχική 0.8.1 και λειτουργεί;** [Κατέβασε το ZIP της 0.8.2](https://github.com/itskudasai/GTA6-Greek/releases/download/v0.8.2/GTA6_Greek_All_Launchers_0.8.2.zip) και κάνε **Εξαγωγή όλων**. Κλείσε το παιχνίδι και τον launcher. Φύλαξε αντίγραφο του παλιού αρχείου εκτός παιχνιδιού και αντικατάστησε μόνο το ομώνυμο αρχείο.

| Έκδοση | Από το νέο ZIP | Στον φάκελο του launcher |
| --- | --- | --- |
| Native | 01 ή 02 → `INSTALL\plugins\gr.bin` | `plugins\gr.bin` |
| Legacy | 03 → `INSTALL\mods\greek_text.bin` | `mods\greek_text.bin` |

<a id="switch"></a>

### Αλλαγή μεταξύ Native και Legacy ή διαφορετικά ονόματα αρχείων

1. Απενεργοποίησε την παλιά μετάφραση και κλείσε το παιχνίδι και τον launcher.
2. Σύγκρινε τα αρχεία με το `INSTALL` του παλιού ZIP. Μετακίνησε μόνο τα αρχεία της παλιάς μετάφρασης σε αντίγραφο ασφαλείας εκτός παιχνιδιού. Φύλαξε χωριστά τυχόν δικές σου διορθώσεις και παλιά `.tsv`.
3. Εγκατάστησε και τα τέσσερα αρχεία της νέας έκδοσης ακολουθώντας τις οδηγίες για [Native](#native) ή [Legacy](#legacy). Κράτησε ενεργή μόνο μία μετάφραση.

<a id="remove"></a>

## Πώς αφαιρώ τη μετάφραση;

Για Coroq, κλείσε το παιχνίδι και μετακίνησε μόνο τα τέσσερα ελληνικά αρχεία από το `plugins` του VISE-Kelvaroq. Για PengVIn Native, απενεργοποίησε το Greek Language, μετακίνησε τον φάκελο `greek-language` και μόνο το δικό του GreekFont από το VFS. Για Proton/Wine, αφαίρεσε μόνο τα τέσσερα αρχεία του INSTALL και επανάφερε τα αντίγραφα.

Για τις υπόλοιπες εκδόσεις: Απενεργοποίησε το πρόσθετο μετάφρασης και κλείσε το παιχνίδι και τον launcher. Αφαίρεσε μόνο τα τέσσερα αρχεία που αντιστοιχούν στο `INSTALL` της έκδοσής σου και επανάφερε τα αντίγραφα που κράτησες. Άφησε στη θέση τους τους φακέλους `mods` και `plugins`, το VISE και τα υπόλοιπα mods.

<a id="verify"></a>

## Προαιρετικός έλεγχος του ZIP

Άνοιξε τον [έλεγχο αρχείων στην ιστοσελίδα](https://itskudasai.github.io/GTA6-Greek/#verify), πάτησε **Επιλογή ZIP** και διάλεξε το αρχείο που κατέβασες, πριν την εξαγωγή. Ο έλεγχος γίνεται στον υπολογιστή σου. Επιβεβαιώνει ότι το αρχείο είναι ίδιο με το δημοσιευμένο ZIP. Δεν ελέγχει για κακόβουλο λογισμικό.

Σε Linux μπορείς και από το τερματικό με `sha256sum "όνομα-του-αρχείου.zip"`. Σύγκρινε με τις [τιμές SHA-256](README.md#checksums) του αντίστοιχου ZIP.

<details>
<summary>Προτιμώ να χρησιμοποιήσω PowerShell</summary>

Άνοιξε PowerShell στον φάκελο λήψεων. Εκτέλεσε μόνο την εντολή για το αρχείο σου και σύγκρινε το αποτέλεσμα με την [αντίστοιχη τιμή SHA-256](README.md#checksums).

**ZIP μετάφρασης**

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath ".\GTA6_Greek_All_Launchers_0.8.2.zip"
```

**ZIP installer**

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath ".\GTA6-Greek-AutoSetup-0.8.2.zip"
```

</details>

[Πίσω στην αρχική σελίδα του GitHub](README.md) · [Discord](https://discord.gg/dMYDppXhms)
