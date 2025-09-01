import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { DxTextBoxModule } from "devextreme-angular";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { DmNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dmNumberFindForm/dmNumberFindForm.module";
import { TipAuditTrailModule } from "src/sm_client/app/components/tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxTextBoxModule,
        GridModule,
        DmNumberFindFormModule,
        TipAttributeDirectivesModule,
        TipAuditTrailModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./dmAssociatedChildDocument').then(m => m., )
  }
]),
        DmAssociatedChildDocument
    ],
})
export class DmAssociatedChildDocumentModule {}
