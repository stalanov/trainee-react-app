import type { Species, SpeciesUi } from '../types/species.type';

class SpeciesService {
  species = new Map<string, SpeciesUi>();
  pages = new Map<number, SpeciesUi[]>();
  count = 0;

  async getSpeciesPage(page: number): Promise<SpeciesUi[]> {
    if (!this.pages.has(page)) {
      await this.fetchSpeciesPage(page);
    }
    return this.pages.get(page) || [];
  }

  async fetchSpeciesPage(page: number): Promise<void> {
    const response = await fetch(`https://swapi.dev/api/species/?page=${page}`);
    const data = await response.json();
    this.count = data.count;
    const species = data.results;
    const speciesUi = await this.cacheSpecies(species);
    this.pages.set(page, speciesUi);
  }

  async getSpecieById(id: string): Promise<SpeciesUi | null> {
    if (!this.species.has(id)) {
      await this.fetchSpecieById(id);
    }
    return this.species.get(id) || null;
  }

  async cacheSpecies(species: Species[]): Promise<SpeciesUi[]> {
    const speciesUi = [];
    for (let i = 0; i < species.length; i++) {
      const specie = species[i];
      const id = specie.url.match(/\d+/)?.[0] || '';
      const specieUi = { ...specie, id };
      speciesUi.push(specieUi);
      this.species.set(id, specieUi);
    }
    return speciesUi;
  }

  async fetchSpecieById(id: string) {
    const response = await fetch(`https://swapi.dev/api/species/${id}/`);
    const specie = await response.json();
    await this.cacheSpecies(Array.of(specie));
  }
}

export default SpeciesService;
