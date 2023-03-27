import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { SnParamsTestInspection } from "./snParamsTestInspection.component";
import { snParamsTestInspectionState } from "./snParamsTestInspection.state";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      TipAttributeDirectivesModule,
      UIRouterModule.forChild({
        states: [
            snParamsTestInspectionState
        ]
      })
    ],
    declarations: [ SnParamsTestInspection ],
  })
  class SnParamsTestInspectionModule { }
  
  export { SnParamsTestInspectionModule };