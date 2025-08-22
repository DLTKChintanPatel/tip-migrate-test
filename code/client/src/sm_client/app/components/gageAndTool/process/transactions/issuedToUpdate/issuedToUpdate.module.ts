// MIGRATION: Replacing UI-Router with Angular Router
import { CommonModule } from '@angular/common';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core"; 
import { IssuedToUpdate } from './issuedToUpdate.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { WorkOrderFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { AssetNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { FactoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { WorkCenterFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { ProgramFindFormModule } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module";
import { DxHtmlEditorModule } from 'devextreme-angular';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        LoginIdFindFormModule,
        WorkOrderFindFormModule,
        AssetNumberFindFormModule,
        FactoryFindFormModule,
        LocationFindFormModule,
        WorkCenterFindFormModule,
        ProgramFindFormModule,
        DxHtmlEditorModule,
        TipAttributeDirectivesModule,
        IssuedToUpdate,
    ],
})
export class IssuedToUpdateModule {}
