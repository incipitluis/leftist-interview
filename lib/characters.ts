import data from "./leftist_characters.json";

export type Character = {
  id: number;
  nombre: string;
  nacionalidad: string;
  ciudad_nacimiento: string;
  pais_nacimiento: string;
  anio_nacimiento: number;
  anio_fallecimiento: number | null;
  corriente_ideologica: string[];
  partidos: string[];
  evento_destacado: {
    titulo: string;
    anio: number;
    tipo: string;
    descripcion: string;
  };
};

export const characters: Character[] = data;

export function getCharacter(id: number): Character | undefined {
  return characters.find((character) => character.id === id);
}

export function vida(character: Character): string {
  return `${character.anio_nacimiento} — ${character.anio_fallecimiento ?? "presente"}`;
}

export function numeroFicha(id: number): string {
  return String(id).padStart(3, "0");
}
