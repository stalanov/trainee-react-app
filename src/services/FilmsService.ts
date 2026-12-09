import { getImageUrl } from '../helpers/ImageFetcher';
import type { Film, FilmUi } from '../types/film.type';
import type { PaginationResponse } from '../types/pagination-response.type';

class FilmsService {
  films = new Map<string, FilmUi>();
  pages = new Map<number, FilmUi[]>();
  count = 0;

  async getFilmsPage(page: number): Promise<FilmUi[]> {
    if (!this.pages.has(page)) {
      await this.fetchFilmsPage(page);
    }
    return this.pages.get(page) || [];
  }

  async fetchFilmsPage(page: number): Promise<void> {
    const response = await fetch(`https://swapi.dev/api/films/?page=${page}`);
    const data: PaginationResponse<Film> = await response.json();
    this.count = data.count;
    const films = data.results;
    const filmsUi = await this.cacheFilms(films);
    this.pages.set(page, filmsUi);
  }

  async getFilmById(id: string): Promise<FilmUi | null> {
    if (!this.films.has(id)) {
      await this.fetchFilmById(id);
    }
    return this.films.get(id) || null;
  }

  async cacheFilms(films: Film[]): Promise<FilmUi[]> {
    const posterUrls = await this.takeImages(films);
    const filmsUi: FilmUi[] = [];
    for (let i = 0; i < films.length; i++) {
      const film = films[i];
      const posterUrl = posterUrls[i] || '../../broken-image.png';
      const id = film.url.match(/\d+/)?.[0] || '';
      const filmUi = { ...film, id, posterUrl };
      filmsUi.push(filmUi);
      this.films.set(id, filmUi);
    }
    return filmsUi;
  }

  async fetchFilmById(id: string): Promise<void> {
    const response = await fetch(`https://swapi.dev/api/films/${id}/`);
    const film = await response.json();
    await this.cacheFilms(Array.of(film));
  }

  takeImages(films: Film[]) {
    const urls = films.map((film) => {
      return getImageUrl(`Star Wars ${film.episode_id}`);
    });
    return Promise.all(urls);
  }
}

export default FilmsService;
