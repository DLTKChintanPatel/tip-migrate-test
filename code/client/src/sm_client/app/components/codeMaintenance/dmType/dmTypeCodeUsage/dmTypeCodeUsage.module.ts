import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DmTypeCodeUsage } from "./dmTypeCodeUsage.component";
import { dmTypeCodeUsageState } from "./dmTypeCodeUsage.state";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      TipAttributeDirectivesModule,
      UIRouterModule.forChild({
        states: [
            dmTypeCodeUsageState
        ]
      })
    ],
    declarations: [ DmTypeCodeUsage ],
  })
  class DmTypeCodeUsageModule { }
  
  export { DmTypeCodeUsageModule };
  