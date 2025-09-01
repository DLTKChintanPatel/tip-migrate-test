// // LINT_TAG EDC7CD874B890DAF056EE394EC1D4397715A09332CC742454F11A2C3DB922510
 'use strict';
 import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

 import { NgModule  } from "@angular/core";
 import { FormsModule } from "@angular/forms";
 // MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
 import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
 import { FindFormModule } from "src/sm_client/app/components/common/findFormAngular/genericFindForm/findForm.module";
 import { acSecurityGroupApprovalRelRoute } from "./acSecurityGroupApprovalRel.state";
 import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
 import { DispositionCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { DxTextBoxModule } from 'devextreme-angular';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        FindFormModule,
        TipAttributeDirectivesModule,
        DispositionCodeFindFormModule,
        ReassigneeFindFormModule,
        DxTextBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./acSecurityGroupApprovalRel.component').then(m => m.acSecurityGroupApprovalRelRoute)
  }
]),
        AcSecurityGroupApprovalRelComponent
    ],
})
 
 class AcSecurityGroupApprovalRelModule { }
 
 export { AcSecurityGroupApprovalRelModule };