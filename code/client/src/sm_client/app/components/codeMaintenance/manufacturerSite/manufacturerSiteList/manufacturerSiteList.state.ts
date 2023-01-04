import {Ng2StateDeclaration} from "@uirouter/angular";
import {ManufacturerSiteList} from './manufacturerSiteList.component';

export const manufacturerSiteListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.manufacturersite.manufacturersitelist",
  url: "/manufacturersitelist",
  component: ManufacturerSiteList
};