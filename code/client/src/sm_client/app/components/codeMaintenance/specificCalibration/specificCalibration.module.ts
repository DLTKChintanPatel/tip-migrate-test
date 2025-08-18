import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { AssetNumberFindFormModule } from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { SpecificCalibrationComponent } from "./specificCalibration.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { specificCalibrationState } from ...;
import { SpecificCalibrationCopyWizardModalModule } from "./specificCalibrationCopyWizardModal/specificCalibrationCopyWizardModal.module";
import { SpecificCalibrationDetailModule } from "./specificCalibrationDetail/specificCalibrationDetail.module";
import { SpecificCalibrationListModule } from "./specificCalibrationList/specificCalibrationList.module";
import { SpecificCalibrationQueryModule } from "./specificCalibrationQuery/specificCalibrationQuery.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        SpecificCalibrationQueryModule,SpecificCalibrationListModule,
        SpecificCalibrationDetailModule,
        SpecificCalibrationCopyWizardModalModule,
        AssetNumberFindFormModule,

    ],
    declarations: [SpecificCalibrationComponent]
})

export class SpecificCalibrationModule {  }