import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { projectToProgramRelationProgramCodeState } from './projectToProgramRelationProgramCode.state';
import { ProjectToProgramRelationProgramCode } from './projectToProgramRelationProgramCode.component';
import { ProgramFindFormModule } from '../../../../../common/findFormAngular/programFindForm/programFindForm.module';
import { GridModule } from '../../../../../tipBasicComponents/grid/grid.module';
import { DxTextBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    FormsModule,
    ProgramFindFormModule,
    GridModule,
    DxTextBoxModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        projectToProgramRelationProgramCodeState
      ]
    }),
  ],
  declarations: [ProjectToProgramRelationProgramCode]
})
class ProjectToProgramRelationProgramCodeModule { }

export { ProjectToProgramRelationProgramCodeModule };
