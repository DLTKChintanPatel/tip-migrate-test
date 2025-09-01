import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";

import { ReassigneeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { DepartmentFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.module';
import { DmNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/dmNumberFindForm/dmNumberFindForm.module';
import { DmCategoryFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/dmCategoryFindForm/dmCategoryFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        ReassigneeFindFormModule,
        DepartmentFindFormModule,
        DmNumberFindFormModule,
        DmCategoryFindFormModule,
        LoginIdFindFormModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./dmVoidDocumentQuery').then(m => m., )
  }
]),
        DmVoidDocumentQuery
    ],
})
class DmVoidDocumentQueryModule { }

export { DmVoidDocumentQueryModule };
