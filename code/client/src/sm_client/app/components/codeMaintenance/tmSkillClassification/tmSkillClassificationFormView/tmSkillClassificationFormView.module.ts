import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tmSkillClassificationFormViewState } from './tmSkillClassificationFormView.state';
import { TmSkillClassificationFormView } from './tmSkillClassificationFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        tmSkillClassificationFormViewState
      ]
    }),
  ],
  declarations: [TmSkillClassificationFormView]
})
class TmSkillClassificationFormViewModule { }

export { TmSkillClassificationFormViewModule };
