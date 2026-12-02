import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowRight, FiCopy, FiFileText, FiGithub, FiLinkedin, FiMail, FiSearch } from "react-icons/fi";

// Keyboard-first navigation: press ⌘K / Ctrl+K anywhere to jump to a section or project.
export default function CommandPalette({ open, setOpen, projects, profile, onOpenProject, onCopyEmail }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const go = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    return [
      { group: "Navigate", label: "Experience", icon: FiArrowRight, run: go("experience") },
      { group: "Navigate", label: "Projects", icon: FiArrowRight, run: go("work") },
      { group: "Navigate", label: "Publications", icon: FiArrowRight, run: go("publications") },
      { group: "Navigate", label: "Education", icon: FiArrowRight, run: go("education") },
      { group: "Navigate", label: "Leadership", icon: FiArrowRight, run: go("leadership") },
      { group: "Navigate", label: "Toolkit", icon: FiArrowRight, run: go("skills") },
      { group: "Navigate", label: "Contact", icon: FiArrowRight, run: go("contact") },
      ...projects.map((p) => ({ group: "Projects", label: p.title, hint: p.tagline, icon: FiSearch, run: () => onOpenProject(p) })),
      { group: "Actions", label: "Copy email address", icon: FiCopy, run: onCopyEmail },
      { group: "Actions", label: "Open résumé", icon: FiFileText, run: () => window.open(profile.resume, "_blank") },
      { group: "Actions", label: "Send an email", icon: FiMail, run: () => (window.location.href = `mailto:${profile.email}`) },
      { group: "Actions", label: "LinkedIn", icon: FiLinkedin, run: () => window.open(profile.linkedin, "_blank") },
      { group: "Actions", label: "GitHub", icon: FiGithub, run: () => window.open(profile.github, "_blank") },
    ];
  }, [projects, profile, onOpenProject, onCopyEmail]);

  const filtered = items.filter((i) => `${i.label} ${i.hint || ""} ${i.group}`.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [setOpen]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const run = (item) => {
    setOpen(false);
    setTimeout(item.run, 60);
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") setOpen(false);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    }
    if (e.key === "Enter" && filtered[active]) run(filtered[active]);
  };

  let lastGroup = null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="palette-backdrop" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            className="palette"
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
          >
            <div className="palette-input">
              <FiSearch />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onKeyDown}
                placeholder="Search projects, sections, actions…"
                aria-label="Search"
              />
              <kbd>esc</kbd>
            </div>
            <ul className="palette-list">
              {filtered.length === 0 && <li className="palette-empty">No results for “{query}”</li>}
              {filtered.map((item, i) => {
                const header = item.group !== lastGroup ? item.group : null;
                lastGroup = item.group;
                const Icon = item.icon;
                return (
                  <React.Fragment key={`${item.group}-${item.label}`}>
                    {header && <li className="palette-group">{header}</li>}
                    <li>
                      <button className={i === active ? "is-active" : ""} onMouseEnter={() => setActive(i)} onClick={() => run(item)}>
                        <Icon />
                        <span>{item.label}</span>
                        {item.hint && <small>{item.hint}</small>}
                      </button>
                    </li>
                  </React.Fragment>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
