import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DmTypeFindFormModule } from "../../common/findFormAngular/dmTypeFindForm/dmTypeFindForm.module";
import { SessionVariables } from "./sessionVariables.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { sessionVariablesState } from ...;


@NgModule({
  imports: [
    BrowserModule,
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    DxHtmlEditorModule,
    TipAttributeDirectivesModule,
    DmTypeFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ SessionVariables ],
  
})
class SessionVariablesModule { }

export { SessionVariablesModule };