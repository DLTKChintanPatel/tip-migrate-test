import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { ExportLicenseQueryModule } from './exportLicenseQuery/exportLicenseQuery.module';
import { ExportLicenseListModule } from './exportLicenseList/exportLicenseList.module';
import { ExportLicenseFormViewModule } from './exportLicenseFormView/exportLicenseFormView.module';
import { ExportLicense }  from './exportLicense.component';
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FormsModule } from "@angular/forms";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ExportLicensePartNumberRelModule } from "./exportLicensePartNumberRel/exportLicensePartNumberRel.module";
import { ExportLicenseLoginIdRelModule } from "./exportLicenseLoginIdRel/exportLicenseLoginIdRel.module";
import { ExportLicenseCountryCodeRelModule } from './exportLicenseCountryCodeRel/exportLicenseCountryCodeRel.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ExportLicenseQueryModule, ExportLicenseListModule,
        ExportLicenseFormViewModule,
        ExportLicensePartNumberRelModule,
        ExportLicenseLoginIdRelModule,
        ExportLicenseCountryCodeRelModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        TipInfoDrilldownModule,
        PartNumberFindFormModule,
        ExportLicense
    ],
})
class ExportLicenseModule { }

export { ExportLicenseModule };
