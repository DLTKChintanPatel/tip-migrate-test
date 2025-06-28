import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DmTypeFindFormModule } from "../../common/findFormAngular/dmTypeFindForm/dmTypeFindForm.module";
import { SessionVariables } from "./sessionVariables.component";
import { sessionVariablesState } from "./sessionVariables.state";


@NgModule({
  imports: [
    BrowserModule,
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    DxHtmlEditorModule,
    TipAttributeDirectivesModule,
    DmTypeFindFormModule,
    UIRouterModule.forChild({
        states: [
           sessionVariablesState
        ]
      }),
  ],
  declarations: [ SessionVariables ],
  
})
class SessionVariablesModule { }

export { SessionVariablesModule };