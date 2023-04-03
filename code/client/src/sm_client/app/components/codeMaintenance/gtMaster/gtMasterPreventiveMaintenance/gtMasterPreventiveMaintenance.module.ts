import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { gtMasterPreventiveMaintenanceState } from "./gtMasterPreventiveMaintenance.state";
import { GtMasterPreventiveMaintenanceComponent } from "./gtMasterPreventiveMaintenance.component";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { ProcedureCodeFindFormModule } from "../../../common/findFormAngular/procedureCodeFindForm/procedureCodeFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { DxTextBoxModule } from "devextreme-angular";
import { MaintenanceDetailsModule } from "../../../gageAndTool/common/maintenanceDetails-angular/maintenanceDetails.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [gtMasterPreventiveMaintenanceState]
        }),
        GridModule,
        SupplierFindFormModule,
        ProcedureCodeFindFormModule,
        DxTextBoxModule,
        MaintenanceDetailsModule,

    ],
    declarations: [GtMasterPreventiveMaintenanceComponent],
})
class GtMasterPreventiveMaintenanceModule {};
export { GtMasterPreventiveMaintenanceModule };