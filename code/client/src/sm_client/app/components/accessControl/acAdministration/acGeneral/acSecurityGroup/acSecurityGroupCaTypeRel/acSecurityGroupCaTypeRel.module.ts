// // LINT_TAG FCD46B10F6D82B90763257B2B2BC3C2943706ADABD81E1C17504FCA4C2381FAF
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
    loadComponent: () => import('./acSecurityGroupCaTypeRel.component').then(m => m., )
  }
]),
        AcSecurityGroupCaTypeRelComponent
    ],
})

class AcSecurityGroupCaTypeRelModule { }

export { AcSecurityGroupCaTypeRelModule };