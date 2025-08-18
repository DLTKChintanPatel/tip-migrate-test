import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { PartGroupToCommonCritModule } from "./partGroupToCommonCriteria/partGroupToCommonCriteria.module";
import { PartGroupToCommonListModule } from "./partGroupToCommonList/partGroupToCommonList.module";
import { PartGroupToCommonQueryModule } from "./partGroupToCommonQuery/partGroupToCommonQuery.module";
import { FormsModule } from "@angular/forms";
import { PartGroupToCommonRelation }  from './partGroupToCommonRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { partGroupToCommonRelationState } from ...;
import { TipAttributeDirectivesModule } from './../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceModule } from "./../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "./../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "./../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        PartGroupToCommonCritModule,
        PartGroupToCommonListModule,
        PartGroupToCommonQueryModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule
    ],
    declarations: [ PartGroupToCommonRelation ],
    
  })
  class IPpartGroupToCommonRelationModule { }

  export {IPpartGroupToCommonRelationModule};
