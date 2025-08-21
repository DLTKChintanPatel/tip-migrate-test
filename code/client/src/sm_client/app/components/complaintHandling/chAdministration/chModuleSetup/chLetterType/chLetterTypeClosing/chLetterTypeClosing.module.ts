import { NgModule } from "@angular/core";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { ChLetterTypeClosing } from "./chLetterTypeClosing.component";
import { FormsModule } from "@angular/forms";
import { DxCheckBoxModule, DxHtmlEditorModule } from 'devextreme-angular';
// MIGRATION: UI-Router removed

// MIGRATION: Replacing UI-Router with Angular Router
// 
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        DxCheckBoxModule,
        DxHtmlEditorModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ ChLetterTypeClosing ],
})

export class ChLetterTypeClosingModule {}