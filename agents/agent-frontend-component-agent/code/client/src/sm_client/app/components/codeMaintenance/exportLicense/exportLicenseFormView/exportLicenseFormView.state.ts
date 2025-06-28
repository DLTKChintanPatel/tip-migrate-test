import {Ng2StateDeclaration} from "@uirouter/angular";
import {ExportLicenseFormView} from './exportLicenseFormView.component';

export const exportLicenseFormViewState: Ng2StateDeclaration = { 
  name: "app.exportlicense.exportlicenseformview",
  url: "/exportlicenseformview",
  component: ExportLicenseFormView
};