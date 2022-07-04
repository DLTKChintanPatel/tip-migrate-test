import {Ng2StateDeclaration} from "@uirouter/angular";
import {ManufacturerSite} from './manufacturerSite.component';

export const manufacturerSiteState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.manufacturersite",
  url: "/manufacturersite",
  component: ManufacturerSite,
  abstract: true
};