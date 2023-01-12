import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ExportLicenseQueryModule } from './exportLicenseQuery/exportLicenseQuery.module';
import { ExportLicenseListModule } from './exportLicenseList/exportLicenseList.module';
import { ExportLicenseFormViewModule } from './exportLicenseFormView/exportLicenseFormView.module';
import { ExportLicense }  from './exportLicense.component';
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { exportLicenseState } from "./exportLicense.state";
import { FormsModule } from "@angular/forms";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { AuditTypeFindFormModule } from "../../common/findFormAngular/auditTypeFindForm/auditTypeFindForm.module";
import { LocationFindFormModule } from "../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { ExportLicensePartNumberRelModule } from "./exportLicensePartNumberRel/exportLicensePartNumberRel.module";
import { ExportLicenseLoginIdRelModule } from "./exportLicenseLoginIdRel/exportLicenseLoginIdRel.module";
import { ExportLicenseCountryCodeRelModule } from "./exportLicenseCountryCodeRel/exportLicenseCountryCodeRel.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        exportLicenseState
      ]
    }),
    ExportLicenseQueryModule,
    ExportLicenseListModule,
    ExportLicenseFormViewModule,
    ExportLicensePartNumberRelModule,
    ExportLicenseLoginIdRelModule,
    ExportLicenseCountryCodeRelModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
    TipInfoDrilldownModule,
    AuditTypeFindFormModule,
    LocationFindFormModule,
    SupplierFindFormModule,
    PartNumberFindFormModule,
  ],
  declarations: [ ExportLicense ],
  entryComponents: []
})
class ExportLicenseModule { }

export { ExportLicenseModule };
