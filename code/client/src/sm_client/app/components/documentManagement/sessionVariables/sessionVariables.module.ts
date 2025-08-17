import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DmTypeFindFormModule } from "../../common/findFormAngular/dmTypeFindForm/dmTypeFindForm.module";
import { SessionVariables } from "./sessionVariables.component";
import { sessionVariablesState } from "./sessionVariables.state";


@NgModule({
  imports: [FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    DxHtmlEditorModule,
    TipAttributeDirectivesModule,
    DmTypeFindFormModule,
    UIRouterModule.forChild({
        states: [
           sessionVariablesState
        ]
      })
    ],
  declarations: [ SessionVariables ],
  
})
class SessionVariablesModule { }

export { SessionVariablesModule };