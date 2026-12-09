import { getImageUrl } from '../helpers/ImageFetcher';
import type { Planet, PlanetUi } from '../types/planet.type';

class PlanetsService {
  planets = new Map<string, PlanetUi>();
  pages = new Map<number, PlanetUi[]>();
  count = 0;

  async getPlanetsPage(page: number): Promise<PlanetUi[]> {
    if (!this.pages.has(page)) {
      await this.fetchPlanetsPage(page);
    }
    return this.pages.get(page) || [];
  }

  async fetchPlanetsPage(page: number): Promise<void> {
    const response = await fetch(`https://swapi.dev/api/planets/?page=${page}`);
    const data = await response.json();
    this.count = data.count;
    const planets = data.results;
    const planetsUi = await this.cachePlanets(planets);
    this.pages.set(page, planetsUi);
  }

  async getPlanetById(id: string) {
    if (!this.planets.has(id)) {
      await this.fetchPlanetById(id);
    }
    return this.planets.get(id);
  }

  async cachePlanets(planets: Planet[]): Promise<PlanetUi[]> {
    const pictureUrls = await this.takeImages(planets);
    const planetsUi: PlanetUi[] = [];
    for (let i = 0; i < planets.length; i++) {
      const planet = planets[i];
      let pictureUrl = pictureUrls[i];
      pictureUrl =
        pictureUrl &&
        pictureUrl !== 'https://upload.wikimedia.org/wikipedia/commons/7/72/Chott_el_Djerid_-_Lars_homestead.jpg'
          ? pictureUrl
          : 'https://upload.wikimedia.org/wikipedia/commons/8/83/Random_planet_by_lilyu-1.png';
      const id = planet.url.match(/\d+/)?.[0] || '';
      const planetUi = { ...planet, pictureUrl, id };
      planetsUi.push(planetUi);
      this.planets.set(id, planetUi);
    }
    return planetsUi;
  }

  async fetchPlanetById(id: string) {
    const response = await fetch(`https://swapi.dev/api/planets/${id}/`);
    const planet = await response.json();
    await this.cachePlanets(Array.of(planet));
  }

  takeImages(planets: Planet[]) {
    const urls = planets.map((planet) => {
      return getImageUrl(planet.name);
    });
    return Promise.all(urls);
  }
}

export default PlanetsService;
