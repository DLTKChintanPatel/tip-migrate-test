import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
// LocationFindFormModule import removed - was incorrectly importing from component file

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DevExtremeModule,
        GridModule,
        ReassigneeFindFormModule,
        // LocationFindFormModule removed - was incorrectly imported
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./caTypeRelApprovalGroup').then(m => m., )
  }
]),
        // CaTypeRelApprovalGroup removed - standalone component
    ],
    declarations: [
        // No declarations - standalone components managed separately
    ],
    exports: [
        // No exports - standalone components used directly
    ]
})
export class CaTypeRelApprovalGroupModule { }
