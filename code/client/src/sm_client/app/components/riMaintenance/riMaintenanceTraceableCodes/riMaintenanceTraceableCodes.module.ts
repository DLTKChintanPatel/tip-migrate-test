import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DxCheckBoxModule, DxNumberBoxModule, DxTextBoxModule } from "devextreme-angular";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ReceivingInspectionTraceableCodes } from "./riMaintenanceTraceableCodes.component";
import { ManufacturerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { RiMaintenanceSerialNumberModule } from "../riMaintenanceSerialNumber/riMaintenanceSerialNumber.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule, TipAttributeDirectivesModule,
        DxCheckBoxModule,
        ManufacturerFindFormModule,
        RiMaintenanceSerialNumberModule,
        DxTextBoxModule,
        DxNumberBoxModule,
        ReceivingInspectionTraceableCodes
    ],
})
class ReceivingInspectionTraceableCodesModule { }

export { ReceivingInspectionTraceableCodesModule };
