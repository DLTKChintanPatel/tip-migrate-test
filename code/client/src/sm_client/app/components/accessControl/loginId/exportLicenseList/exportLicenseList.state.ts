'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { ExportLicenseListComponent } from "./exportLicenseList.component";

export const exportLicenseListState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.loginid.exportlicenselist",
  url: "/exportlicenselist",
  component: ExportLicenseListComponent,
};