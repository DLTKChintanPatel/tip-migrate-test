import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ModuleAccessGuard } from '../../guards/module-access.guard';
import { DevExtremeModule } from "devextreme-angular";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { DefectCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DevExtremeModule,
        GridModule,
        DefectCodeFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./ncTypeSetupDefectCodeRelation').then(m => m., )
  }
]),
        NcTypeSetupDefectCodeRelation
    ],
})
class NcTypeSetupDefectCodeRelationModule { }

export { NcTypeSetupDefectCodeRelationModule };
