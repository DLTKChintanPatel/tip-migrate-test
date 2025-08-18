import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { gtMasterPreventiveMaintenanceState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule,
        SupplierFindFormModule,
        ProcedureCodeFindFormModule,
        DxTextBoxModule,
        MaintenanceDetailsModule
    ],
    declarations: [GtMasterPreventiveMaintenanceComponent],
})
class GtMasterPreventiveMaintenanceModule {};
export { GtMasterPreventiveMaintenanceModule };