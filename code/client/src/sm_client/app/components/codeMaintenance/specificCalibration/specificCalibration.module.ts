import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { AssetNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { SpecificCalibrationComponent } from "./specificCalibration.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { SpecificCalibrationCopyWizardModalModule } from "./specificCalibrationCopyWizardModal/specificCalibrationCopyWizardModal.module";
import { SpecificCalibrationDetailModule } from "./specificCalibrationDetail/specificCalibrationDetail.module";
import { SpecificCalibrationListModule } from "./specificCalibrationList/specificCalibrationList.module";
import { SpecificCalibrationQueryModule } from './specificCalibrationQuery/specificCalibrationQuery.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        SpecificCalibrationQueryModule, SpecificCalibrationListModule,
        SpecificCalibrationDetailModule,
        SpecificCalibrationCopyWizardModalModule,
        AssetNumberFindFormModule,
        SpecificCalibrationComponent
    ],
})

export class SpecificCalibrationModule {}