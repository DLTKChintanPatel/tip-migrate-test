import {Ng2StateDeclaration} from "@uirouter/angular";
import {CountryCodeList} from './countryCodeList.component';

export const countryCodeListState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.codemaintenance.countrycode.countrycodelist",
  url: "/countrycodelist",
  component: CountryCodeList
};