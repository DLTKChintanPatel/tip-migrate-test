import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GenericCodeMaintenanceModule } from "../genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { DmCategory } from "./dmCategory.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { dmCategoryState } from ...;
import { DmCategoryFormViewModule } from "./dmCategoryFormView/dmCategoryFormView.module";
import { DmCategoryListModule } from "./dmCategoryList/dmCategoryList.module";
import { DmCategoryQueryModule } from "./dmCategoryQuery/dmCategoryQuery.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    DmCategoryQueryModule,
    DmCategoryListModule,
    DmCategoryFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ DmCategory ],
  
})
class DmCategoryModule { }

export { DmCategoryModule };
