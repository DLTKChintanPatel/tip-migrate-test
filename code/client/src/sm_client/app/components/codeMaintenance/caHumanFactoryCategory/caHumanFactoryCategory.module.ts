import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { CaHumanFactoryCategoryQueryModule } from './caHumanFactoryCategoryQuery/caHumanFactoryCategoryQuery.module';
import { CaHumanFactoryCategoryListModule } from './caHumanFactoryCategoryList/caHumanFactoryCategoryList.module';
import { CaHumanFactoryCategoryFormViewModule } from './caHumanFactoryCategoryFormView/caHumanFactoryCategoryFormView.module';
import { CaHumanFactoryCategory }  from './caHumanFactoryCategory.component';
import { caHumanFactoryCategoryState } from './caHumanFactoryCategory.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        caHumanFactoryCategoryState
      ]
    }),
    CaHumanFactoryCategoryQueryModule,
    CaHumanFactoryCategoryListModule,
    CaHumanFactoryCategoryFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ CaHumanFactoryCategory ],
  entryComponents: []
})
class CaHumanFactoryCategoryModule { }

export { CaHumanFactoryCategoryModule };
