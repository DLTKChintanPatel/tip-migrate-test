import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxCheckBoxModule, DxNumberBoxModule, DxTextBoxModule } from "devextreme-angular";

// MIGRATION: State files will be converted to Angular Router routes
// import { RiMaintenanceTraceableCodesState } from ...;
import { ReceivingInspectionTraceableCodes } from "./riMaintenanceTraceableCodes.component";
import { ManufacturerFindFormModule } from "../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { RiMaintenanceSerialNumberModule } from "../riMaintenanceSerialNumber/riMaintenanceSerialNumber.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GridModule,TipAttributeDirectivesModule,
        DxCheckBoxModule,
        ManufacturerFindFormModule,
        RiMaintenanceSerialNumberModule,
        DxTextBoxModule,
        DxNumberBoxModule,
       
    ],
    declarations: [ReceivingInspectionTraceableCodes]
})
class ReceivingInspectionTraceableCodesModule { }

export { ReceivingInspectionTraceableCodesModule };
