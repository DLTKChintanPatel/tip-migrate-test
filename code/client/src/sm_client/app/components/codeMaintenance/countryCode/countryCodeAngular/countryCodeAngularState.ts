import {Ng2StateDeclaration} from "@uirouter/angular";
import {CountryCodeAngular} from './countryCodeAngular.component';

export const countryCodeAngularState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.codemaintenance.countrycode.countrycodeangular",
  url: "/countrycodeangular",
  component: CountryCodeAngular
};