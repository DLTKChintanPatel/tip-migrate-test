import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { AmProcessToCommonRelationQueryModule } from './amProcessQuery/amProcessToCommonRelationQuery.module';
import { AmProcessToCommonRelationListModule } from './amProcessCodeList/amProcessToCommonRelationList.module';
import { AmProcessToCommonCritModule } from './amProcessToCommonCrit/amProcessToCommonCrit.module';
import { ProcessToCommonRelation }  from './amProcessToCommonRelation.component';
import { amProcessToCommonRelationState } from './amProcessToCommonRelation.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        amProcessToCommonRelationState
      ]
    }),
    AmProcessToCommonRelationQueryModule,
    AmProcessToCommonRelationListModule,
    AmProcessToCommonCritModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ProcessToCommonRelation ],
  entryComponents: []
})
class AmProcessToCommonRelationModule { }

export { AmProcessToCommonRelationModule };
