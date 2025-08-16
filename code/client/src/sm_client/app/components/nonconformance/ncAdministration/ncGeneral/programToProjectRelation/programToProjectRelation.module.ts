import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ProgramToProjectRelationQueryModule } from './programToProjectRelationQuery/programToProjectRelationQuery.module';
import { ProgramToProjectRelationListModule } from './programToProjectRelationList/programToProjectRelationList.module';

import { ProgramToProjectRelation }  from './programToProjectRelation.component';
import { programToProjectRelationState } from './programToProjectRelation.state';
import { GenericCodeMaintenanceModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { ProgramToProjectRelationProjectCodeModule } from "./programToProjectRelationProjectCode/programToProjectRelationProjectCode.module";

@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        programToProjectRelationState
      ]
    }),
    ProgramToProjectRelationQueryModule,
    ProgramToProjectRelationListModule,
    ProgramToProjectRelationProjectCodeModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ProgramToProjectRelation ],
  
})
class ProgramToProjectRelationModule { }

export { ProgramToProjectRelationModule };
