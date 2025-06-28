import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { snParamsOperationRoutesState } from "./snParamsOperationRoutes.state";
import { SnParamsOperationRoutes } from "./snParamsOperationRoutes.component";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      TipAttributeDirectivesModule,
      OperationFindFormModule,
      UIRouterModule.forChild({
        states: [
            snParamsOperationRoutesState
        ]
      })
    ],
    declarations: [ SnParamsOperationRoutes ],
  })
  class SnParamsOperationRoutesModule { }
  
  export { SnParamsOperationRoutesModule };