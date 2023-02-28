import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxCheckBoxModule, DxNumberBoxModule, DxTextBoxModule } from "devextreme-angular";

import { RiMaintenanceTraceableCodesState } from "./riMaintenanceTraceableCodes.state";
import { ReceivingInspectionTraceableCodes } from "./riMaintenanceTraceableCodes.component";
import { ManufacturerFindFormModule } from "../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { RiMaintenanceSerialNumberModule } from "../riMaintenanceSerialNumber/riMaintenanceSerialNumber.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                RiMaintenanceTraceableCodesState
            ]
        }),
        GridModule,
        TipAttributeDirectivesModule,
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
