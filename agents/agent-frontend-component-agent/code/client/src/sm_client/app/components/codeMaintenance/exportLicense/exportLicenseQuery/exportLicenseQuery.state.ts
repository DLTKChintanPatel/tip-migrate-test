import {Ng2StateDeclaration} from "@uirouter/angular";
import {ExportLicenseQuery} from './exportLicenseQuery.component';

export const exportLicenseQueryState: Ng2StateDeclaration = { 
  name: "app.exportlicense.exportlicensequery",
  url: "/exportlicensequery",
  component: ExportLicenseQuery
};