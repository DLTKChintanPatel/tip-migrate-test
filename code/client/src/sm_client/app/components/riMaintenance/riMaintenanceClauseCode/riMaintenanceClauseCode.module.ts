import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { RiMaintenanceClauseCodeComponent } from "./riMaintenanceClauseCode.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
//import { CustomerFindFormModule } from './riMaintenanceClauseCode.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule, DxHtmlEditorModule,
        TipAttachmentBarModule,
        RiMaintenanceClauseCodeComponent
    ],
})
class RiMaintenanceClauseCodeModule { }

export { RiMaintenanceClauseCodeModule };
