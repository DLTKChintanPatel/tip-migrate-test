// LINT_TAG CD81558E3963143D1DADA5B04006E0D5CFC0A46992E5B509F4419E7CF8DD2478
'use strict';
import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router"; 
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { RouteCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GridModule,
        RouteCodeFindFormModule,
        OperationFindFormModule,
        ReassigneeFindFormModule,
        DxCheckBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./operationCodeQuery.component').then(m => m., )
  }
]),
        OperationCodeQueryComponent
    ],
})

class OperationCodeQueryModule { }

export { OperationCodeQueryModule };

