import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TmSkillLevelDetail } from './tmSkillLevelDetail.component';
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { tmSkillLevelDetailState } from './tmSkillLevelDetail.state';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        tmSkillLevelDetailState
      ]
    }),
  ],
  declarations: [TmSkillLevelDetail]
})
class TmSkillLevelDetailModule { }

export { TmSkillLevelDetailModule };
