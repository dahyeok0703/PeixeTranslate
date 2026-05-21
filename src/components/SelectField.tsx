import type { LanguageOption } from '../data/languageOptions';

type Props = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: LanguageOption[];
  id?: string;
};

export default function SelectField({ label, value, onChange, options, id }: Props) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <select
        id={id}
        className="select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-ink-900">
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
