import {Ng2StateDeclaration} from "@uirouter/angular";
import {CountryCode} from './countryCode.component';

export const countryCodeState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.codemaintenance.countrycode",
  url: "/countrycode",
  component: CountryCode,
  abstract: true
};