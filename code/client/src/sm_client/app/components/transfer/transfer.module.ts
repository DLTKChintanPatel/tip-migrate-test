import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { TransferComponent } from "./transfer.component";
import { BrowserModule } from "@angular/platform-browser";
// import { ComponentModule } from "../components.module";
import { FormsModule } from "@angular/forms";
import { provideHttpClient, withInterceptorsFromDi } from "@angular/common/http";
import { TipAttachmentBarModule } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipInfoDrilldownModule } from "../common/tipInfoDrilldown/tipInfoDrilldown.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { transferState } from ...;
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";

@NgModule({ 
    declarations: [TransferComponent], 
    imports: [CommonModule,
        BrowserModule,
        FormsModule,
        // ComponentModule,
        TipAttachmentBarModule,
        TipInfoDrilldownModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModuleclass TransferModule { }
