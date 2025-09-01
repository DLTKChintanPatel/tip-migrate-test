// // LINT_TAG D386202747965082601F05C1FA144649EDF8F7983A99607B1B8D106C1EBE9B9B
// 'use strict';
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
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DispositionCodeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        FindFormModule,
        TipAttributeDirectivesModule,
        DispositionCodeFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./acSecurityGroupChTypeRel.component').then(m => m., )
  }
]),
        AcSecurityGroupChTypeRelComponent
    ],
})

class AcSecurityGroupChTypeRelModule { }

export { AcSecurityGroupChTypeRelModule };