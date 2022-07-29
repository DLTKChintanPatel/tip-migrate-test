import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceModule } from "../genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { DmCategory } from "./dmCategory.component";
import { dmCategoryState } from "./dmCategory.state";
import { DmCategoryFormViewModule } from "./dmCategoryFormView/dmCategoryFormView.module";
import { DmCategoryListModule } from "./dmCategoryList/dmCategoryList.module";
import { DmCategoryQueryModule } from "./dmCategoryQuery/dmCategoryQuery.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        dmCategoryState
      ]
    }),
    DmCategoryQueryModule,
    DmCategoryListModule,
    DmCategoryFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ DmCategory ],
  entryComponents: []
})
class DmCategoryModule { }

export { DmCategoryModule };
