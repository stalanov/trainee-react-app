import { Route, Routes } from 'react-router';
import { Home } from '../home/Home';
import { Films } from '../films/Films';
import { Film } from '../films/film/Film';
import { People } from '../people/People';
import { Person } from '../people/person/Person';
import { Planets } from '../planets/Planets';
import { Planet } from '../planets/planet/Planet';
import { Species } from '../species/Species';
import { Specie } from '../species/specie/Specie';
import { Starships } from '../starships/Starships';
import { Starship } from '../starships/starship/Starship';
import { Vehicles } from '../vehicles/Vehicles';
import { Vehicle } from '../vehicles/vehicle/Vehicle';
import './Main.css';

export const Main = () => {
  return (
    <div className="main-background">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/films" element={<Films />} />
        <Route path="/films/:id" element={<Film />} />
        <Route path="/people" element={<People />} />
        <Route path="/people/:id" element={<Person />} />
        <Route path="/planets" element={<Planets />} />
        <Route path="/planets/:id" element={<Planet />} />
        <Route path="/species" element={<Species />} />
        <Route path="/species/:id" element={<Specie />} />
        <Route path="/starships" element={<Starships />} />
        <Route path="/starships/:id" element={<Starship />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/vehicles/:id" element={<Vehicle />} />
      </Routes>
    </div>
  );
};
