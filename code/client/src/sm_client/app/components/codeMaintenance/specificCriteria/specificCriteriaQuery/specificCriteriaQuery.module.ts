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
import { DxCheckBoxModule } from "devextreme-angular";
import { GenericCodeMaintenanceQueryModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { CustomerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { ProcessFindFormModule } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.module";
import { SkillLevelFindFormModule } from "src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { DefectLocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/defectLocationFindForm/defectLocationFindForm.module";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        CustomerFindFormModule,
        LoginIdFindFormModule,
        OperationFindFormModule,
        ProcessFindFormModule,
        PartNumberFindFormModule,
        SkillLevelFindFormModule,
        DefectLocationFindFormModule,
        TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./specificCriteriaQuery').then(m => m., )
  }
]),
        SpecificCriteriaQuery
    ],
})
class SpecificCriteriaQueryModule { }

export { SpecificCriteriaQueryModule };
