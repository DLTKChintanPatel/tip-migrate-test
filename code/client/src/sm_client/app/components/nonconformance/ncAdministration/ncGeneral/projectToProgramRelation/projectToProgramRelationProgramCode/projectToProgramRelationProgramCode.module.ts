import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { projectToProgramRelationProgramCodeState } from './projectToProgramRelationProgramCode.state';
import { ProjectToProgramRelationProgramCode } from './projectToProgramRelationProgramCode.component';
import {TipAttributeDirectivesModule} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ProgramFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { DxTextBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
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
