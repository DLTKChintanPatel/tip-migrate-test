import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ModuleAccessGuard } from '../../../../../../services/module-access.guard';
// 
// MIGRATION: State import disabled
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
        RouterModule.forChild([
  {
    path: '',
  }
]),
    ],
})
export class ProjecttoprogramrelationprogramcodeModule {}