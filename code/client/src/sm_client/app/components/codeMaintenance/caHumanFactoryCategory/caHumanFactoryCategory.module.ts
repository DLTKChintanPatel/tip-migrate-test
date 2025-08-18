import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { CaHumanFactoryCategoryQueryModule } from './caHumanFactoryCategoryQuery/caHumanFactoryCategoryQuery.module';
import { CaHumanFactoryCategoryListModule } from './caHumanFactoryCategoryList/caHumanFactoryCategoryList.module';
import { CaHumanFactoryCategoryFormViewModule } from './caHumanFactoryCategoryFormView/caHumanFactoryCategoryFormView.module';
import { CaHumanFactoryCategory }  from './caHumanFactoryCategory.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { caHumanFactoryCategoryState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        CaHumanFactoryCategoryQueryModule,CaHumanFactoryCategoryListModule,
    CaHumanFactoryCategoryFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ CaHumanFactoryCategory ],
  
})
class CaHumanFactoryCategoryModule { }

export { CaHumanFactoryCategoryModule };
