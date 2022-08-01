import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tmJobToSkillRelationState } from './tmJobToSkillRelation.state';
import { TmJobToSkillRelation } from './tmJobToSkillRelation.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        tmJobToSkillRelationState
      ]
    }),
  ],
  declarations: [TmJobToSkillRelation]
})
class TmJobToSkillRelationModule { }

export { TmJobToSkillRelationModule };
