import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LoginIdFindFormModule } from "../../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { ReassigneeFindFormModule } from "../../../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { CmTypeActivationComponent } from "./cmTypeActivation.component";
import { cmTypeActivationState } from "./cmTypeActivation.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    LoginIdFindFormModule,
    ReassigneeFindFormModule,
    UIRouterModule.forChild({
      states: [ cmTypeActivationState ],
    }),
  ],
  declarations: [ CmTypeActivationComponent ],
})
class CmTypeActivationModule { }

export { CmTypeActivationModule };
