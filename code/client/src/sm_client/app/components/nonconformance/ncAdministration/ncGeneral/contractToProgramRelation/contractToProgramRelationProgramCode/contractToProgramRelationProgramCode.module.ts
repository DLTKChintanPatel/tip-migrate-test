import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ModuleAccessGuard } from '../../../../../../services/module-access.guard';
// 
// MIGRATION: State import disabled
import { DxTextBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        DxTextBoxModule,
        CommonModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
  }
]),
    ],
})
export class ContracttoprogramrelationprogramcodeModule {}