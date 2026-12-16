import { useMemo, useState, type FormEvent } from "react";
import MedicineNavigationMenu from "@/components/ui/medicine-navigation-menu";
import { medicineCategories, medicineReference } from "@/data/medicine-reference";

export default function MedicineReference() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return medicineReference.filter((entry) => {
      const categoryMatches = category === "All categories" || entry.category === category;
      const searchText = [entry.name, entry.category, entry.className, ...entry.keywords]
        .join(" ")
        .toLowerCase();
      return categoryMatches && (!normalized || searchText.includes(normalized));
    });
  }, [category, query]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => event.preventDefault();

  return (
    <section className="medlib" id="medicine-library" aria-label="Medicine reference search">
      <div className="medlib__inner">
        <MedicineNavigationMenu
          onSelectCategory={(selectedCategory) => {
            setQuery("");
            setCategory(selectedCategory);
            document.getElementById("medicine-search")?.scrollIntoView({ behavior: "smooth", block: "center" });
          }}
          onSelectMedicine={(medicineName) => {
            setQuery(medicineName);
            setCategory("All categories");
            document.getElementById("medicine-search")?.scrollIntoView({ behavior: "smooth", block: "center" });
          }}
        />

        <form className="medlib__controls" role="search" onSubmit={handleSubmit}>
          <label className="medlib__search-label" htmlFor="medicine-search">
            Search by medicine name, product class or category
          </label>
          <div className="medlib__control-row">
            <input
              id="medicine-search"
              className="medlib__search"
              type="search"
              autoComplete="off"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="e.g. paracetamol, antibiotic, vitamin"
            />
            <div className="medlib__filter-group">
              <label className="medlib__filter-label" htmlFor="medicine-category">Category</label>
              <select
                id="medicine-category"
                className="medlib__filter"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                {medicineCategories.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
          </div>
          <p className="medlib__search-hint">This search does not match symptoms to treatments or recommend a medicine.</p>
        </form>

        <p className="medlib__count" role="status" aria-live="polite">
          {results.length} matching {results.length === 1 ? "entry" : "entries"} · Selected examples only—not a complete list or verified store stock
        </p>

        <div className="medlib__urgent" id="medicine-urgent" role="note">
          <strong>Seek urgent care for an emergency.</strong>
          Severe breathing difficulty, loss of consciousness, a seizure, suspected overdose or a severe allergic
          reaction needs immediate medical attention. Contact local emergency services.
        </div>

        <details className="medlib__sources" id="medicine-sources">
          <summary id="medicine-sources-title">Official sources &amp; safety references</summary>
          <div className="medlib__sources-content">
            <p>
              These short entries are general context, not full product monographs. Check the leaflet for the exact
              pack and consult a qualified professional for personal advice.
            </p>
            <ul>
              <li><a href="https://cdsco.gov.in/opencms/resources/UploadCDSCOWeb/2018/UploadPublic_NoticesFiles/nlem2022.pdf" target="_blank" rel="noreferrer">CDSCO · National List of Essential Medicines 2022 (PDF)</a></li>
              <li><a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=1858931&amp;reg=48&amp;lang=2" target="_blank" rel="noreferrer">Press Information Bureau · NLEM 2022 overview</a></li>
              <li><a href="https://cdsco.gov.in/opencms/opencms/en/Acts-and-rules/Drugs-Rules/" target="_blank" rel="noreferrer">CDSCO · Drugs Rules and official notifications</a></li>
              <li><a href="https://www.who.int/publications/i/item/9789240062382" target="_blank" rel="noreferrer">WHO · AWaRe antibiotic guidance for health workers</a></li>
              <li><a href="https://ipc.gov.in/PvPI/about.html" target="_blank" rel="noreferrer">Indian Pharmacopoeia Commission · Pharmacovigilance Programme of India</a></li>
              <li><a href="https://www.who.int/initiatives/medication-without-harm" target="_blank" rel="noreferrer">WHO · Medication Without Harm</a></li>
            </ul>
          </div>
        </details>
      </div>
    </section>
  );
}
