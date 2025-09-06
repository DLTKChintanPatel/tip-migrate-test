import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { DefectToFactoryRelationQueryModule } from './defectToFactoryRelationQuery/defectToFactoryRelationQuery.module';
import { DefecttofactoryrelationlistModule } from './defectToFactoryRelationList/defectToFactoryRelationList.module';
import { DefecttofactoryrelationfactorycodeModule } from './defectToFactoryRelationFactoryCode/defectToFactoryRelationFactoryCode.module';
import { DefectToFactoryRelation }  from './defectToFactoryRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "../../../../../../app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../../../../app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        DefectToFactoryRelationQueryModule,
        DefecttofactoryrelationlistModule,
        DefecttofactoryrelationfactorycodeModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule
    ],
    declarations: [
        DefectToFactoryRelation
    ]
})
class DefectToFactoryRelationModule { }

export { DefectToFactoryRelationModule };
