import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { CaHumanFactoryCategoryQueryModule } from './caHumanFactoryCategoryQuery/caHumanFactoryCategoryQuery.module';
import { CaHumanFactoryCategoryListModule } from './caHumanFactoryCategoryList/caHumanFactoryCategoryList.module';
import { CaHumanFactoryCategoryFormViewModule } from './caHumanFactoryCategoryFormView/caHumanFactoryCategoryFormView.module';
import { CaHumanFactoryCategory }  from './caHumanFactoryCategory.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CaHumanFactoryCategoryQueryModule, CaHumanFactoryCategoryListModule,
        CaHumanFactoryCategoryFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        CaHumanFactoryCategory
    ],
})
class CaHumanFactoryCategoryModule { }

export { CaHumanFactoryCategoryModule };
