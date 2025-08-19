import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { chLetterTypeClosingState } from ...;
import { ChLetterTypeClosing } from "./chLetterTypeClosing.component";
import { FormsModule } from "@angular/forms";
import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";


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
    declarations: [ ChLetterTypeClosing ]
})

export class ChLetterTypeClosingModule {};