
/**
 * Injects data-source-loc attributes into HTML tags based on their line numbers.
 * This simulates the Babel source injection requested in the PDF.
 */
export function injectSourceLocation(html: string): string {
  const lines = html.split('\n');
  const processedLines = lines.map((line, index) => {
    const lineNumber = index + 1;
    // Replace the first occurrence of an opening tag with one containing the attribute
    // This is a simplified regex for demonstration
    return line.replace(/<([a-zA-Z0-9]+)(?![^>]*data-source-loc)/g, (match, tag) => {
      // Find where to insert (right after tag name)
      return `<${tag} data-source-loc="${lineNumber}:1:${tag}"`;
    });
  });
  return processedLines.join('\n');
}

/**
 * Converts a standard CSS string into an object of rules (simplified).
 */
export function parseCSSToObject(css: string): Record<string, any> {
  const stylesBySelector: Record<string, any> = {};

  // Eliminamos comentarios para que no interfieran con el parseo
  const cleanCss = css.replace(/\/\*[\s\S]*?\*\//g, '');
  
  // Regex para capturar selector { propiedades }
  const ruleRegex = /([^{]+)\s*{\s*([^}]+)\s*}/g;
  let match;

  while ((match = ruleRegex.exec(cleanCss)) !== null) {
    const selector = match[1].trim();
    if (!selector) continue;

    const declarations = match[2].trim().split(';');
    const rules: Record<string, string> = {};

    declarations.forEach(decl => {
      const parts = decl.split(':');
      if (parts.length >= 2) {
        const prop = parts.shift()?.trim();
        const value = parts.join(':').trim(); // Por si el valor tiene ':' (ej: url o bases64)
        if (prop && value) {
          const camelProp = prop.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
          rules[camelProp] = value;
        }
      }
    });
    stylesBySelector[selector] = rules;
  }
  
  return stylesBySelector;
}

/**
 * Generates a CSS string from an element's selector and styles.
 * In a real AST implementation, we would modify the existing CSS block.
 */
/*
export function generateUpdatedCSS(currentCss: string, selector: string, styles: any): string {
  const allStyles = parseCSSToObject(currentCss);
  
  // Fusionamos lo que ya existe en el CSS con los nuevos cambios del panel
  const existingStylesForSelector = allStyles[selector] || {};
  const mergedStyles = { ...existingStylesForSelector, ...styles };

  const styleString = Object.entries(mergedStyles)
    .filter(([_, value]) => value !== undefined && value !== '' && value !== null)
    .map(([key, value]) => {
      const kebabProp = key.replace(/([A-Z])/g, '-$1').toLowerCase();
      return `  ${kebabProp}: ${value};`;
    })
    .join('\n');

  const newRule = `${selector} {\n${styleString}\n}`;
  const escapedSelector = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`^${escapedSelector}\\s*{[^}]*}`, 'm');

  if (regex.test(currentCss)) {
    return currentCss.replace(regex, newRule);
  } else {
    // Si no existe (o si es el primero y falló la regex anterior por el comentario inicial)
    // intentamos una búsqueda global menos estricta
    const globalRegex = new RegExp(`${escapedSelector}\\s*{[^}]*}`, 'g');
    if (globalRegex.test(currentCss)) {
      return currentCss.replace(globalRegex, newRule);
    }
    // Si realmente no existe, se añade al final
    return currentCss.trim() + `\n\n` + newRule;
  }
}*/

/**
 * Genera el CSS de forma quirúrgica para evitar parpadeos y respetar comentarios.
 */
export function generateUpdatedCSS(currentCss: string, selector: string, newStyles: any): string {
  const allStyles = parseCSSToObject(currentCss);
  
  // 1. Fusionar estilos: lo que ya existe en el código + el cambio del panel
  const existingStylesForSelector = allStyles[selector] || {};
  const mergedStyles = { ...existingStylesForSelector, ...newStyles };

  // 2. Crear el bloque de propiedades (el contenido dentro de {})
  const styleString = Object.entries(mergedStyles)
    .filter(([_, value]) => value !== undefined && value !== '' && value !== null)
    .map(([key, value]) => {
      const kebabProp = key.replace(/([A-Z])/g, '-$1').toLowerCase();
      return `  ${kebabProp}: ${value};`;
    })
    .join('\n');

  const escapedSelector = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Regex que captura 3 grupos: (lo que hay antes) (el bloque del selector) (lo que hay después)
  const regex = new RegExp(`([\\s\\S]*?)${escapedSelector}\\s*{[\\s\\S]*?}([\\s\\S]*)`);

  if (regex.test(currentCss)) {
    // REEMPLAZO QUIRÚRGICO:
    // Mantenemos exactamente el texto de antes y después, solo cambiamos el medio.
    return currentCss.replace(regex, `$1${selector} {\n${styleString}\n}$2`);
  } else {
    // Si el selector no existe, lo añadimos al final respetando el contenido actual
    const separator = currentCss.trim() === "" ? "" : "\n\n";
    return `${currentCss.trim()}${separator}${selector} {\n${styleString}\n}\n`;
  }
}