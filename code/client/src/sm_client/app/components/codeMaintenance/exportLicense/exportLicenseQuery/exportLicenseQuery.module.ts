import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { exportLicenseQueryState } from './exportLicenseQuery.state';
import { ExportLicenseQuery } from './exportLicenseQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from "devextreme-angular";
import { GenericCodeMaintenanceQueryModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    DxCheckBoxModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        exportLicenseQueryState
      ]
    }),
  ],
  declarations: [ExportLicenseQuery]
})
class ExportLicenseQueryModule { }

export { ExportLicenseQueryModule };
