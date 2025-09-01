import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ModuleAccessGuard } from '../../guards/module-access.guard';
// MIGRATION: State files will be converted to Angular Router routes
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
    loadComponent: () => import('./contractToProgramRelationProgramCode').then(m => m., )
  }
]),
        ContractToProgramRelationProgramCode
    ],
})
class ContractToProgramRelationProgramCodeModule { }

export { ContractToProgramRelationProgramCodeModule };
