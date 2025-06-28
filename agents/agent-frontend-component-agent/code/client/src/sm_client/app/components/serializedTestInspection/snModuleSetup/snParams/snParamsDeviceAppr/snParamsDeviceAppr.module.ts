import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { SkillLevelFindFormModule } from "src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { snParamsDeviceApprState } from "./snParamsDeviceAppr.state";
import { SnParamsDeviceAppr } from "./snParamsDeviceAppr.component";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      TipAttributeDirectivesModule,
      SkillLevelFindFormModule,
      UIRouterModule.forChild({
        states: [
            snParamsDeviceApprState
        ]
      })
    ],
    declarations: [ SnParamsDeviceAppr ],
  })
  class SnParamsDeviceApprModule { }
  
  export { SnParamsDeviceApprModule };