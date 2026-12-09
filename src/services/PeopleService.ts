import { getImageUrl } from '../helpers/ImageFetcher';
import type { PaginationResponse } from '../types/pagination-response.type';
import type { Person, PersonUi } from '../types/person.type';
import anonymous from '../assets/anonymous.png';

class PeopleService {
  people = new Map<string, PersonUi>();
  pages = new Map<number, PersonUi[]>();
  count = 0;

  async getPeoplePage(page: number): Promise<PersonUi[]> {
    if (!this.pages.has(page)) {
      await this.fetchPeoplePage(page);
    }
    return this.pages.get(page) || [];
  }

  async fetchPeoplePage(page: number): Promise<void> {
    const response = await fetch(`https://swapi.dev/api/people/?page=${page}`);
    const data: PaginationResponse<Person> = await response.json();
    this.count = data.count;
    const people = data.results;
    const peopleUi = await this.cachePeople(people);
    this.pages.set(page, peopleUi);
  }

  async getPersonById(id: string): Promise<PersonUi | null> {
    if (!this.people.has(id)) {
      await this.fetchPersonById(id);
    }
    return this.people.get(id) || null;
  }

  async cachePeople(people: Person[]): Promise<PersonUi[]> {
    const portraitUrls = await this.takeImages(people);
    const peopleUi: PersonUi[] = [];
    for (let i = 0; i < people.length; i++) {
      const person = people[i];
      let portraitUrl = portraitUrls[i];
      portraitUrl =
        portraitUrl && portraitUrl !== 'https://upload.wikimedia.org/wikipedia/commons/6/6c/Star_Wars_Logo.svg'
          ? portraitUrl
          : anonymous;
      const id = person.url.match(/\d+/)?.[0] || '';
      const personUi = { ...person, portraitUrl, id };
      peopleUi.push(personUi);
      this.people.set(id, personUi);
    }
    return peopleUi;
  }

  async fetchPersonById(id: string): Promise<void> {
    const response = await fetch(`https://swapi.dev/api/people/${id}/`);
    const person = await response.json();
    await this.cachePeople(Array.of(person));
  }

  takeImages(people: Person[]) {
    const urls = people.map((person) => {
      return getImageUrl(person.name);
    });
    return Promise.all(urls);
  }
}

export default PeopleService;
