import { getImageUrl } from '../helpers/ImageFetcher';
import type { Starship, StarshipUi } from '../types/starship.type';
import starshipImgStub from '../assets/star-wars-ships.jpg';

class StarshipsService {
  starships = new Map<string, StarshipUi>();
  pages = new Map<number, StarshipUi[]>();
  count = 0;

  async getStarshipsPage(page: number): Promise<StarshipUi[]> {
    if (!this.pages.has(page)) {
      await this.fetchStarshipsPage(page);
    }
    return this.pages.get(page) || [];
  }

  async fetchStarshipsPage(page: number): Promise<void> {
    const response = await fetch(`https://swapi.dev/api/starships/?page=${page}`);
    const data = await response.json();
    this.count = data.count;
    const starships = data.results;
    const starshipsUi = await this.cacheStarships(starships);
    this.pages.set(page, starshipsUi);
  }

  async getStarshipById(id: string): Promise<StarshipUi | null> {
    if (!this.starships.has(id)) {
      await this.fetchStarshipById(id);
    }
    return this.starships.get(id) || null;
  }

  async cacheStarships(starships: Starship[]): Promise<StarshipUi[]> {
    const pictureUrls = await this.takeImages(starships);
    const starshipsUi: StarshipUi[] = [];
    for (let i = 0; i < starships.length; i++) {
      const starship = starships[i];
      let pictureUrl = pictureUrls[i];
      pictureUrl = pictureUrl ? pictureUrl : starshipImgStub;
      if (starship.name === 'Executor') {
        pictureUrl = 'https://upload.wikimedia.org/wikipedia/en/d/d9/ImperialstarDestroyer480ppx.png';
      }
      const id = starship.url.match(/\d+/)?.[0] || '';
      const starshipUi = { ...starship, pictureUrl, id };
      starshipsUi.push(starshipUi);
      this.starships.set(id, starshipUi);
    }
    return starshipsUi;
  }

  async fetchStarshipById(id: string): Promise<void> {
    const response = await fetch(`https://swapi.dev/api/starships/${id}/`);
    const specie = await response.json();
    await this.cacheStarships(Array.of(specie));
  }

  takeImages(starships: Starship[]) {
    const urls = starships.map((starship) => {
      return getImageUrl(starship.name);
    });
    return Promise.all(urls);
  }
}

export default StarshipsService;
