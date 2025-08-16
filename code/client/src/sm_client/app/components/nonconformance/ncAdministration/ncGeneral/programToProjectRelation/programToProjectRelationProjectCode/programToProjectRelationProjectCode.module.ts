import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { programToProjectRelationProjectCodeState } from './programToProjectRelationProjectCode.state';
import { ProgramToProjectRelationProjectCode } from './programToProjectRelationProjectCode.component';
import { ProjectFindFormModule } from '../../../../../common/findFormAngular/projectFindForm/projectFindForm.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular';
import { GridModule } from '../../../../../tipBasicComponents/grid/grid.module';

@NgModule({
  imports: [
    DxTextBoxModule,
    CommonModule,
    GridModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    ProjectFindFormModule,
    UIRouterModule.forChild({
      states: [
        programToProjectRelationProjectCodeState
      ]
    }),
  ],
  declarations: [ProgramToProjectRelationProjectCode]
})
class ProgramToProjectRelationProjectCodeModule { }

export { ProgramToProjectRelationProjectCodeModule };
