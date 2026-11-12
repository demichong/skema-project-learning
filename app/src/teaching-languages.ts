// Shared teacher catalogue; learner onboarding keeps its existing source choices.
const codes = "aa ab ae af ak am an ar as av ay az ba be bg bh bi bm bn bo br bs ca ce ch co cr cs cu cv cy da de dv dz ee el en eo es et eu fa ff fi fj fo fr fy ga gd gl gn gu gv ha he hi ho hr ht hu hy hz ia id ie ig ii ik io is it iu ja jv ka kg ki kj kk kl km kn ko kr ks ku kv kw ky la lb lg li ln lo lt lu lv mg mh mi mk ml mn mr ms mt my na nb nd ne ng nl nn no nr nv ny oc oj om or os pa pi pl ps pt qu rm rn ro ru rw sa sc sd se sg si sk sl sm sn so sq sr ss st su sv sw ta te tg th ti tk tl tn to tr ts tt tw ty ug uk ur uz ve vi vo wa wo xh yi yo za zh zu".split(" ");
const names = new Intl.DisplayNames(["en"], { type: "language" });
export const teachingLanguages = [...new Set(codes.map(code => names.of(code) || code))].sort((a,b) => a.localeCompare(b));
export function matchingTeachingLanguages(query: string, selected: string[] = []) {
 const value = query.trim().toLocaleLowerCase();
 const aliases: Record<string,string> = { mandarin: "Chinese", farsi: "Persian", castilian: "Spanish", filipino: "Tagalog" };
 return [...new Set([...teachingLanguages, ...selected])].filter(name => name.toLocaleLowerCase().includes(value) || aliases[value] === name).sort((a,b) => a.localeCompare(b));
}
export function customTeachingLanguage(query: string, selected: string[]) {
 const value = query.trim().replace(/\s+/g, " ");
 return value.length >= 2 && value.length <= 60 && ![...teachingLanguages,...selected].some(name => name.toLocaleLowerCase() === value.toLocaleLowerCase()) ? value : null;
}
