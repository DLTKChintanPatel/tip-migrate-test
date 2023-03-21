import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { SkillLevelFindFormModule } from "src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      NotificationTemplateFindFormModule,
      TipAttributeDirectivesModule,
      SkillLevelFindFormModule,
      UIRouterModule.forChild({
        states: [
            snParamsEscalationState
        ]
      })
    ],
    declarations: [ SnParamsEscalation ],
  })
  class SnParamsEscalationModule { }
  
  export { SnParamsEscalationModule };