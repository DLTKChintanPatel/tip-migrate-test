import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import { ReassigneeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
        ReassigneeFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./criteria').then(m => m., )
  }
]),
        Criteria
    ],
})
class CriteriaModule { }

export { CriteriaModule };
