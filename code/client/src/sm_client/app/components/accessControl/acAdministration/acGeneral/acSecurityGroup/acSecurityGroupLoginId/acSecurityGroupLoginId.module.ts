// LINT_TAG D2D9BE42FE0969BDEA5D83FE81716F945B7F88C9337121C052475D1BE69342D7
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
    loadComponent: () => import('./acSecurityGroupLoginId.component').then(m => m., )
  }
]),
        AcSecurityGroupLoginIdComponent
    ],
})

class AcSecurityGroupLoginIdModule { }

export { AcSecurityGroupLoginIdModule };