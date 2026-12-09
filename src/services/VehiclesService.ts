import type { Vehicle, VehicleUi } from '../types/vehicle.type';

class VehiclesService {
  vehicles = new Map<string, VehicleUi>();
  pages = new Map<number, VehicleUi[]>();
  count = 0;

  async getVehiclesPage(page: number): Promise<VehicleUi[]> {
    if (!this.pages.has(page)) {
      await this.fetchVehiclesPage(page);
    }
    return this.pages.get(page) || [];
  }

  async fetchVehiclesPage(page: number): Promise<void> {
    const response = await fetch(`https://swapi.dev/api/vehicles/?page=${page}`);
    const data = await response.json();
    this.count = data.count;
    const vehicles = data.results;
    const vehiclesUi = await this.cacheVehicles(vehicles);
    this.pages.set(page, vehiclesUi);
  }

  async getVehicleById(id: string): Promise<VehicleUi | null> {
    if (!this.vehicles.has(id)) {
      await this.fetchVehicleById(id);
    }
    return this.vehicles.get(id) || null;
  }

  async cacheVehicles(vehicles: Vehicle[]): Promise<VehicleUi[]> {
    const vehiclesUi: VehicleUi[] = [];
    for (let i = 0; i < vehicles.length; i++) {
      const vehicle = vehicles[i];
      const id = vehicle.url.match(/\d+/)?.[0] || '';
      const vehicleUi = { ...vehicle, id };
      vehiclesUi.push(vehicleUi);
      this.vehicles.set(id, vehicleUi);
    }
    return vehiclesUi;
  }

  async fetchVehicleById(id: string): Promise<void> {
    const response = await fetch(`https://swapi.dev/api/vehicles/${id}/`);
    const vehicle = await response.json();
    await this.cacheVehicles(Array.of(vehicle));
  }
}

export default VehiclesService;
