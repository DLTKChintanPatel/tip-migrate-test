import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { PartGroupToCommonCritModule } from "./partGroupToCommonCriteria/partGroupToCommonCriteria.module";
import { PartGroupToCommonListModule } from "./partGroupToCommonList/partGroupToCommonList.module";
import { PartGroupToCommonQueryModule } from "./partGroupToCommonQuery/partGroupToCommonQuery.module";
import { FormsModule } from "@angular/forms";
import { PartGroupToCommonRelation }  from './partGroupToCommonRelation.component';
import { partGroupToCommonRelationState } from './partGroupToCommonRelation.state';
import { TipAttributeDirectivesModule } from './../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceModule } from "./../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "./../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "./../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
          states: [
            partGroupToCommonRelationState
          ]
        }),
        PartGroupToCommonCritModule,
        PartGroupToCommonListModule,
        PartGroupToCommonQueryModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule
    ],
    declarations: [ PartGroupToCommonRelation ],
    entryComponents: []
  })
  class IPpartGroupToCommonRelationModule { }

  export {IPpartGroupToCommonRelationModule};
