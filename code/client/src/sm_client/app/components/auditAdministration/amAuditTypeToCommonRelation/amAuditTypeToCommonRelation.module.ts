import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
import { AmaudittypequeryModule } from "./amAuditTypeQuery/amAuditTypeQuery.module";
import { AmAuditTypeListModule } from './amAuditTypeList/amAuditTypeList.module';
import { AmaudittypetocommoncritModule } from "./amAuditTypeToCommonCrit/amAuditTypeToCommonCrit.module";
import { AmAuditTypeToCommonRelation }  from './amAuditTypeToCommonRelation.component';
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        AmaudittypequeryModule,
        AmAuditTypeListModule,
        AmaudittypetocommoncritModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        AmAuditTypeToCommonRelation
    ],
})
class AmAuditTypeToCommonRelationModule { }

export { AmAuditTypeToCommonRelationModule };
