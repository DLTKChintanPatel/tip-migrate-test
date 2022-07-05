import {Ng2StateDeclaration} from "@uirouter/angular";
import {ManufacturerSiteQuery} from './manufacturerSiteQuery.component';

export const manufacturerSiteQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.manufacturersite.manufacturersitequery",
  url: "/manufacturersitequery",
  component: ManufacturerSiteQuery
};