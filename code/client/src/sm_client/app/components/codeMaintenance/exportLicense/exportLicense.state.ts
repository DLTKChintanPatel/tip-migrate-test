import {Ng2StateDeclaration} from "@uirouter/angular";
import {ExportLicense} from './exportLicense.component';

export const exportLicenseState: Ng2StateDeclaration = { 
  name: "app.exportlicense",
  url: "/exportlicense",
  component: ExportLicense,
  abstract: true
};