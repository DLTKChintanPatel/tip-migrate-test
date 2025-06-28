import {Ng2StateDeclaration} from "@uirouter/angular";
import {CountryCodeQuery} from './countryCodeQuery.component';

export const countryCodeQueryState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.codemaintenance.countrycode.countrycodequery",
  url: "/countrycodequery",
  component: CountryCodeQuery
};