export type FieldType = 'text' | 'number' | 'select' | 'textarea' | 'date' | 'multicheck';

export interface Field {
  id: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  options?: string[];
}

export interface Subsection {
  title: string;
  fields: Field[];
}

export interface HistorySection {
  id: string;
  label: string;
  icon: string;
  color: string;
  accent: string;
  subsections: Subsection[];
}
