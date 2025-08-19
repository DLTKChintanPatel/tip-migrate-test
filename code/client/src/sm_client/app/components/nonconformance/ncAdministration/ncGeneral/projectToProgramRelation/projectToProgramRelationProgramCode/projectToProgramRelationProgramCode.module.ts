import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { projectToProgramRelationProgramCodeState } from ...;
import { ProjectToProgramRelationProgramCode } from './projectToProgramRelationProgramCode.component';
import { ProgramFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { DxTextBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    FormsModule,
    ProgramFindFormModule,
    GridModule,
    DxTextBoxModule,
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ProjectToProgramRelationProgramCode]
})
class ProjectToProgramRelationProgramCodeModule { }

export { ProjectToProgramRelationProgramCodeModule };
