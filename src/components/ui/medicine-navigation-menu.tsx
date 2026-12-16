import { useEffect, useMemo, useRef, useState } from "react";
import { medicineCategories, medicineReference } from "@/data/medicine-reference";

type OpenPanel = "medicines" | "about" | null;

type MedicineNavigationMenuProps = {
  onSelectCategory: (category: string) => void;
  onSelectMedicine: (medicineName: string) => void;
};

function MedicineIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M8.2 4.8a4.8 4.8 0 0 1 6.8 0l4.2 4.2a4.8 4.8 0 0 1-6.8 6.8l-4.2-4.2a4.8 4.8 0 0 1 0-6.8Z" stroke="currentColor" strokeWidth="1.7" />
      <path d="m10 13 6-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M4 19h5M6.5 16.5v5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 5.5h5.5A3.5 3.5 0 0 1 13 9v10a3 3 0 0 0-3-3H4zM20 5.5h-3A4 4 0 0 0 13 9v10a3 3 0 0 1 3-3h4z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M6.5 9h2.7M6.5 12h2.7M16 9h1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3.5 10h12m-4.5-4.5L15.5 10 11 14.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M8 2.5h4v5.5h5.5v4H12v5.5H8V12H2.5V8H8z" fill="currentColor" />
    </svg>
  );
}

export default function MedicineNavigationMenu({
  onSelectCategory,
  onSelectMedicine,
}: MedicineNavigationMenuProps) {
  const [openPanel, setOpenPanel] = useState<OpenPanel>(null);
  const rootRef = useRef<HTMLElement>(null);
  const medicinesTriggerRef = useRef<HTMLButtonElement>(null);
  const aboutTriggerRef = useRef<HTMLButtonElement>(null);

  const categoryItems = useMemo(() => {
    return medicineCategories
      .filter((category) => category !== "All categories")
      .map((category) => ({
        name: category,
        count: medicineReference.filter((entry) => entry.category === category).length,
      }));
  }, []);

  const featuredEntry = medicineReference.find((entry) => entry.id === "paracetamol") ?? medicineReference[0];

  useEffect(() => {
    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setOpenPanel(null);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || openPanel === null) return;
      event.preventDefault();
      const trigger = openPanel === "medicines" ? medicinesTriggerRef.current : aboutTriggerRef.current;
      setOpenPanel(null);
      trigger?.focus();
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [openPanel]);

  const togglePanel = (panel: Exclude<OpenPanel, null>) => {
    setOpenPanel((current) => current === panel ? null : panel);
  };

  const chooseCategory = (category: string) => {
    setOpenPanel(null);
    onSelectCategory(category);
  };

  const chooseMedicine = (name: string) => {
    setOpenPanel(null);
    onSelectMedicine(name);
  };

  const closeBeforeNavigation = () => setOpenPanel(null);

  return (
    <nav ref={rootRef} className="mednav" aria-label="Medicine guide">
      <div className="mednav__bar">
        <ul className="mednav__links">
          <li>
            <button
              ref={medicinesTriggerRef}
              className={`mednav__trigger${openPanel === "medicines" ? " is-open" : ""}`}
              type="button"
              aria-expanded={openPanel === "medicines"}
              aria-controls="mednav-medicines-panel"
              onClick={() => togglePanel("medicines")}
            >
              <span className="mednav__trigger-icon"><MedicineIcon /></span>
              <span>Medicines</span>
              <span className="mednav__chevron"><ChevronIcon /></span>
            </button>
          </li>
          <li>
            <button
              ref={aboutTriggerRef}
              className={`mednav__trigger${openPanel === "about" ? " is-open" : ""}`}
              type="button"
              aria-expanded={openPanel === "about"}
              aria-controls="mednav-about-panel"
              onClick={() => togglePanel("about")}
            >
              <span className="mednav__trigger-icon"><BookIcon /></span>
              <span>About medicines</span>
              <span className="mednav__chevron"><ChevronIcon /></span>
            </button>
          </li>
          <li><a className="mednav__link" href="#medicine-urgent" onClick={closeBeforeNavigation}>Safety</a></li>
          <li><a className="mednav__link" href="#medicine-sources" onClick={closeBeforeNavigation}>Sources</a></li>
        </ul>
        <span className="mednav__count"><span aria-hidden="true" />{medicineReference.length} selected examples</span>
      </div>

      <div
        id="mednav-medicines-panel"
        className="mednav__panel"
        role="region"
        aria-labelledby="mednav-medicines-title"
        hidden={openPanel !== "medicines"}
      >
        <div className="mednav__panel-head">
          <div>
            <p className="mednav__eyebrow">MEDICINE INDEX · {medicineReference.length} SELECTED ENTRIES</p>
            <h2 id="mednav-medicines-title">Browse medicines and their uses</h2>
            <p>Choose a category or medicine to filter the selected-example count below.</p>
          </div>
          <button className="mednav__close" type="button" onClick={() => setOpenPanel(null)} aria-label="Close medicines menu">
            <CloseIcon />
          </button>
        </div>

        <div className="mednav__medicine-layout">
          <aside className="mednav__category-sidebar" aria-label="Filter medicine entries by category">
            <p className="mednav__eyebrow">CATEGORIES</p>
            <div className="mednav__category-grid">
              <button className="mednav__category mednav__category--all" type="button" onClick={() => chooseCategory("All categories")}>
                <span className="mednav__category-icon"><CrossIcon /></span>
                <span className="mednav__category-copy"><strong>All categories</strong><small>{medicineReference.length} entries</small></span>
                <span className="mednav__category-arrow"><ArrowIcon /></span>
              </button>
              {categoryItems.map((item) => (
                <button className="mednav__category" key={item.name} type="button" onClick={() => chooseCategory(item.name)}>
                  <span className="mednav__category-icon"><CrossIcon /></span>
                  <span className="mednav__category-copy"><strong>{item.name}</strong><small>{item.count} {item.count === 1 ? "entry" : "entries"}</small></span>
                  <span className="mednav__category-arrow"><ArrowIcon /></span>
                </button>
              ))}
            </div>
          </aside>

          <section className="mednav__entry-list" aria-label="Selected medicine entries">
            <p className="mednav__eyebrow">SELECTED MEDICINES</p>
            <div className="mednav__entry-grid">
              {medicineReference.map((entry) => (
                <button className="mednav__entry" key={entry.id} type="button" onClick={() => chooseMedicine(entry.name)}>
                  <span className="mednav__entry-category">{entry.category}</span>
                  <strong>{entry.name}</strong>
                  <small>{entry.className}</small>
                  <span className="mednav__entry-context">{entry.context}</span>
                </button>
              ))}
            </div>
          </section>

          <aside className="mednav__featured">
            <div className="mednav__featured-icon"><MedicineIcon /></div>
            <p className="mednav__eyebrow">QUICK LOOK</p>
            <h3>{featuredEntry.name}</h3>
            <p className="mednav__featured-class">{featuredEntry.className}</p>
            <p className="mednav__featured-context">{featuredEntry.context}</p>
            <p className="mednav__featured-caution"><strong>Safety check:</strong> {featuredEntry.cautions}</p>
            <button className="mednav__featured-link" type="button" onClick={() => chooseMedicine(featuredEntry.name)}>
              Filter by this example <ArrowIcon />
            </button>
          </aside>
        </div>
      </div>

      <div
        id="mednav-about-panel"
        className="mednav__panel mednav__panel--about"
        role="region"
        aria-labelledby="mednav-about-title"
        hidden={openPanel !== "about"}
      >
        <div className="mednav__panel-head">
          <div>
            <p className="mednav__eyebrow">ABOUT THIS GUIDE</p>
            <h2 id="mednav-about-title">Medicine information, made clearer</h2>
            <p>Read the context and cautions, then check the exact pack and speak with a qualified professional.</p>
          </div>
          <button className="mednav__close" type="button" onClick={() => setOpenPanel(null)} aria-label="Close about medicines menu">
            <CloseIcon />
          </button>
        </div>
        <div className="mednav__about-grid">
          <article>
            <span>01</span>
            <h3>General context</h3>
            <p>Entries describe common medicine groups and general uses—not a diagnosis or a recommendation for you.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Check the exact product</h3>
            <p>Brands, ingredients, strengths, forms and warnings can differ. Read the leaflet for the pack you have.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Ask a professional</h3>
            <p>For personal advice, interactions or symptoms, speak with a qualified pharmacist or prescriber.</p>
          </article>
        </div>
        <a className="mednav__about-link" href="#medicine-sources" onClick={closeBeforeNavigation}>Open official sources <ArrowIcon /></a>
      </div>
    </nav>
  );
}
