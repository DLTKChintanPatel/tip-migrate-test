import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import commodityFindFormModule from "../common/commodityFindForm/commodityFindForm";
import customerFindFormModule from "../common/customerFindForm/customerFindForm";
import manufacturerFindFormModule from "../common/manufacturerFindForm/manufacturerFindForm";
import partFamilyFindFormModule from "../common/partFamilyFindForm/partFamilyFindForm";
import partGroupFindFormModule from "../common/partGroupFindForm/partGroupFindForm";
import partNumberFindFormModule from "../common/partNumberFindForm/partNumberFindForm";
import supplierFindFormModule from "../common/supplierFindForm/supplierFindForm";
import warehouseFindFormModule from "../common/warehouseFindForm/warehouseFindForm";

import { RiMaintenanceComponent } from "./riMaintenance.component";
import { RiMaintenanceState } from "./riMaintenance.state";
import { RiMaintenanceListModule } from "./riMaintenanceList/riMaintenanceList.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    BrowserModule,
    UIRouterModule.forChild({
      states: [
        RiMaintenanceState
      ]
    }),
    RiMaintenanceListModule
 
  ],
  declarations: [ RiMaintenanceComponent ]
})
class RiMaintenanceModule { }

export { RiMaintenanceModule };
