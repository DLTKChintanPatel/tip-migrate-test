import {Ng2StateDeclaration} from "@uirouter/angular";
import {CountryCodeFormView} from './countryCodeFormView.component';

export const countryCodeFormViewState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.codemaintenance.countrycode.countrycodeformview",
  url: "/countrycodeformview",
  component: CountryCodeFormView
};