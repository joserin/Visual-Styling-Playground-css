
export interface ElementLocation {
  line: number;
  column: number;
  tag: string;
  className: string;
  id: string;
}

export interface StylingProperties {
  [key: string]: string | undefined;
}

export interface StoreState {
  html: string;
  css: string;
  selectedLocation: ElementLocation | null;
  elementStyles: StylingProperties;
  setHtml: (html: string) => void;
  setCss: (css: string) => void;
  setSelectedLocation: (loc: ElementLocation | null, currentValues: StylingProperties) => void;
  updateStyles: (styles: Partial<StylingProperties>, selector: string) => void;
}