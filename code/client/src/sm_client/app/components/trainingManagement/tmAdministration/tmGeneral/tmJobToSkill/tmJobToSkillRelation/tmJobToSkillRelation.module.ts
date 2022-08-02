import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tmJobToSkillRelationState } from './tmJobToSkillRelation.state';
import { TmJobToSkillRelation } from './tmJobToSkillRelation.component';
import { SkillLevelFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
  imports: [
    GridModule,
    DxTextBoxModule,
    CommonModule,
    SkillLevelFindFormModule,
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
