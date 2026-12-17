import { useEffect, useMemo, useState } from "react";
import { translateText } from "./translations";
import { LanguageContext } from "./LanguageContext";

const LANGUAGE_KEY = "narayanpur-language";
const textSources = new WeakMap();
const attributeSources = new WeakMap();

function getInitialLanguage() {
  try {
    return localStorage.getItem(LANGUAGE_KEY) === "en" ? "en" : "bn";
  } catch (error) {
    console.error("Could not read the saved language preference:", error);
    return "bn";
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    const translatableAttributes = ["alt", "aria-label", "placeholder", "title"];

    const updateText = (node) => {
      const current = node.nodeValue;
      let source = textSources.get(node);
      if (source === undefined || (current !== source && current !== translateText(source, "bn"))) {
        source = current;
        textSources.set(node, source);
      }
      const next = translateText(source, language);
      if (current !== next) node.nodeValue = next;
    };

    const updateAttribute = (element, attribute) => {
      const current = element.getAttribute(attribute);
      if (current === null) return;

      let sources = attributeSources.get(element);
      if (!sources) {
        sources = new Map();
        attributeSources.set(element, sources);
      }

      let source = sources.get(attribute);
      if (source === undefined || (current !== source && current !== translateText(source, "bn"))) {
        source = current;
        sources.set(attribute, source);
      }

      const next = translateText(source, language);
      if (current !== next) element.setAttribute(attribute, next);
    };

    const updateElement = (element) => {
      translatableAttributes.forEach((attribute) => updateAttribute(element, attribute));
    };

    const translateSubtree = (root) => {
      if (root.nodeType === Node.TEXT_NODE) {
        if (root.parentElement && !["SCRIPT", "STYLE", "NOSCRIPT"].includes(root.parentElement.tagName)) {
          updateText(root);
        }
        return;
      }

      if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
      if (root.nodeType === Node.ELEMENT_NODE) updateElement(root);

      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (!["SCRIPT", "STYLE", "NOSCRIPT"].includes(node.parentElement?.tagName)) updateText(node);
      }

      if (root.querySelectorAll) {
        root.querySelectorAll("*").forEach(updateElement);
      }
    };

    const root = document.getElementById("root");
    if (!root) return undefined;

    document.documentElement.lang = language;
    translateSubtree(root);
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === "characterData") {
          translateSubtree(mutation.target);
        } else if (mutation.type === "attributes") {
          updateAttribute(mutation.target, mutation.attributeName);
        } else {
          mutation.addedNodes.forEach(translateSubtree);
        }
      });
    });

    observer.observe(root, {
      attributes: true,
      attributeFilter: translatableAttributes,
      characterData: true,
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage: (nextLanguage) => {
      if (nextLanguage !== "bn" && nextLanguage !== "en") {
        throw new Error(`Unsupported language: ${nextLanguage}`);
      }
      try {
        localStorage.setItem(LANGUAGE_KEY, nextLanguage);
      } catch (error) {
        console.error("Could not save the language preference:", error);
      }
      setLanguage(nextLanguage);
    },
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

