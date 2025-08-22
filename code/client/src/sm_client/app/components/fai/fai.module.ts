import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FormsModule } from "@angular/forms";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FaiComponent } from "./fai.component";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { FaiQueryModule } from "./faiQuery/faiQuery.module";
import { FaiListModule } from "./faiList/faiList.module";
import { FaiInspectModule } from "./faiInspect/faiInspect.module";
import { TipDownloadFileModule } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAuditTrailModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        FaiQueryModule, FaiListModule,
        FaiInspectModule,
        TipDownloadFileModule,
        FaiComponent
    ],
})

class FaiModule {};
export { FaiModule };
