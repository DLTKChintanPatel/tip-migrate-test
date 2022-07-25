import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { AmAuditTypeToCommonRelationQueryModule } from "./amAuditTypeToCommonRelationQuery/amAuditTypeToCommonRelationQuery.module";
import { AmAuditTypeToCommonRelationListModule } from './amAuditTypeToCommonRelationList/amAuditTypeToCommonRelationList.module';
import { AmAuditTypeToCommonRelationFormViewModule } from './amAuditTypeToCommonRelationFormView/amAuditTypeToCommonRelationFormView.module';
import { AmAuditTypeToCommonRelation }  from './amAuditTypeToCommonRelation.component';
import { amAuditTypeToCommonRelationState } from './amAuditTypeToCommonRelation.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        amAuditTypeToCommonRelationState
      ]
    }),
    AmAuditTypeToCommonRelationQueryModule,
    AmAuditTypeToCommonRelationListModule,
    AmAuditTypeToCommonRelationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ AmAuditTypeToCommonRelation ],
  entryComponents: []
})
class AmAuditTypeToCommonRelationModule { }

export { AmAuditTypeToCommonRelationModule };
