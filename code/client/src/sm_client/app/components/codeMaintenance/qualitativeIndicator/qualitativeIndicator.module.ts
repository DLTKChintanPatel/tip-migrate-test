import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { QualitativeIndicatorQueryModule } from './qualitativeIndicatorQuery/qualitativeIndicatorQuery.module';
import { QualitativeIndicatorListModule } from './qualitativeIndicatorList/qualitativeIndicatorList.module';
import { QualitativeIndicatorFormViewModule } from './qualitativeIndicatorFormView/qualitativeIndicatorFormView.module';
import { QualitativeIndicator }  from './qualitativeIndicator.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        QualitativeIndicatorQueryModule,
        QualitativeIndicatorListModule,
        QualitativeIndicatorFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        QualitativeIndicator
    ],
})
class QualitativeIndicatorModule { }

export { QualitativeIndicatorModule };
