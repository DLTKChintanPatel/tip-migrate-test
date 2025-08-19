import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule } from "devextreme-angular";
import { CaLetter } from "./caLetter.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { caLetterState } from ...;


@NgModule({
    imports:[
        FormsModule,
		TipTrimSpaceModule,
        DxHtmlEditorModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [
        CaLetter
    ],
})

class CaLetterModule { };
export { CaLetterModule };