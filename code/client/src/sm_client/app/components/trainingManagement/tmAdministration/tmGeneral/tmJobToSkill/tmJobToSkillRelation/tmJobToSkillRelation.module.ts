import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tmJobToSkillRelationState } from './tmJobToSkillRelation.state';
import { TmJobToSkillRelation } from './tmJobToSkillRelation.component';
import { SkillLevelFindFormModule } from '../../../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular';
import { GridModule } from '../../../../../tipBasicComponents/grid/grid.module';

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
