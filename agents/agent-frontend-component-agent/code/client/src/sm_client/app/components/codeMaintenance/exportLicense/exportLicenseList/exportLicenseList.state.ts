import {Ng2StateDeclaration} from "@uirouter/angular";
import {ExportLicenseList} from './exportLicenseList.component';

export const exportLicenseListState: Ng2StateDeclaration = { 
  name: "app.exportlicense.exportlicenselist",
  url: "/exportlicenselist",
  component: ExportLicenseList
};