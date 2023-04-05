import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { OperationFindFormModule } from "../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { TcSessionVariables } from "./tcSessionVariables.component";
import { tcSessionVariablesState } from "./tcSessionVariables.state";



@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TipAttributeDirectivesModule,
    OperationFindFormModule,
    UIRouterModule.forChild({
        states: [
           tcSessionVariablesState
        ]
      }),
  ],
  declarations: [ TcSessionVariables ],
  entryComponents: []
})
class TcSessionVariablesModule { }

export { TcSessionVariablesModule };