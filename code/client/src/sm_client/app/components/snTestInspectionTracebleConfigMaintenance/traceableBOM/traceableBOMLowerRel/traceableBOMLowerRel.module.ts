import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import {  TraceableBOMLowerRelComponent } from "./traceableBOMLowerRel.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        DxTextBoxModule,
        PartNumberFindFormModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        TraceableBOMLowerRelComponent
    ],
})

class TraceableBOMLowerRelModule {};

export { TraceableBOMLowerRelModule };