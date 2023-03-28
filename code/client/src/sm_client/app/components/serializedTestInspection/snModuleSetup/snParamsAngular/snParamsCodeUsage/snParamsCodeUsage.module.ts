import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { SnParamsCodeUsage } from "./snParamsCodeUsage.component";
import { snParamsCodeUsageState } from "./snParamsCodeUsage.state";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      TipAttributeDirectivesModule,
      UIRouterModule.forChild({
        states: [
            snParamsCodeUsageState
        ]
      })
    ],
    declarations: [ SnParamsCodeUsage ],
  })
  class SnParamsCodeUsageModule { }
  
  export { SnParamsCodeUsageModule };