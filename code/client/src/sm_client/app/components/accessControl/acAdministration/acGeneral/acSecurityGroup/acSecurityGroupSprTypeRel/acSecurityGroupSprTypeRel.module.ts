// LINT_TAG D19415387908DE84570500324E54D1B9FE189BA58D675856DD04F87D13137E7E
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
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        FindFormModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./acSecurityGroupSprTypeRel.component').then(m => m., )
  }
]),
        AcSecurityGroupSprTypeRelComponent
    ],
})

class AcSecurityGroupSprTypeRelModule { }

export { AcSecurityGroupSprTypeRelModule };