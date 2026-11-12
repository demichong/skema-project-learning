import { useId } from "react";
import { KeyboardInput } from "./mobile";
import { teachingLanguages } from "./teaching-languages";
export default function LanguageField({ value, onChange, mobile }: { value: string; onChange: (value: string) => void; mobile: boolean }) {
 const id=useId(), Input=mobile ? KeyboardInput : "input";
 return <label className="tw-field"><span>Language</span><Input aria-label="Language" list={id} value={value} maxLength={60} placeholder="Search or enter a language" onChange={event=>onChange(event.target.value)} /><datalist id={id}>{[...new Set([...teachingLanguages,value])].filter(Boolean).map(language=><option key={language} value={language}/>)}</datalist></label>;
}
