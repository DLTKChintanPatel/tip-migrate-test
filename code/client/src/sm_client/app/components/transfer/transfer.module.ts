import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { TransferComponent } from "./transfer.component";
// BrowserModule removed - should only be used in app.module.ts
// 
// CIRCULAR DEPENDENCY FIX: ComponentModule removed - this module is imported BY ComponentModule
// import { ComponentModule } from "../components.module";
import { FormsModule } from "@angular/forms";
import { provideHttpClient, withInterceptorsFromDi } from "@angular/common/http";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
// MIGRATION: Replacing UI-Router with Angular Router
@NgModule({
    imports: [CommonModule,
        // BrowserModule removed - CommonModule is sufficient for feature modules
        FormsModule,
        // ComponentModule,
        TipAttachmentBarModule,
        TipInfoDrilldownModule,
        RouterModule
        // MIGRATION: Angular Router will be configured separately
        , TransferComponent],
})
export class TransferModule { }