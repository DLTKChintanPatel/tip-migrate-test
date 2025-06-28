import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { exportLicenseListState } from './exportLicenseList.state';
import { ExportLicenseList } from './exportLicenseList.component';
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        exportLicenseListState
      ]
    }),
  ],
  declarations: [ExportLicenseList]
})
class ExportLicenseListModule { }

export { ExportLicenseListModule };
