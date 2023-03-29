import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { AssetNumberFindFormModule } from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { SpecificCalibrationComponent } from "./specificCalibration.component";
import { specificCalibrationState } from "./specificCalibration.state";
import { SpecificCalibrationCopyWizardModalModule } from "./specificCalibrationCopyWizardModal/specificCalibrationCopyWizardModal.module";
import { SpecificCalibrationDetailModule } from "./specificCalibrationDetail/specificCalibrationDetail.module";
import { SpecificCalibrationListModule } from "./specificCalibrationList/specificCalibrationList.module";
import { SpecificCalibrationQueryModule } from "./specificCalibrationQuery/specificCalibrationQuery.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                specificCalibrationState,
            ],
        }),
        SpecificCalibrationQueryModule,
        SpecificCalibrationListModule,
        SpecificCalibrationDetailModule,
        SpecificCalibrationCopyWizardModalModule,
        AssetNumberFindFormModule,

    ],
    declarations: [SpecificCalibrationComponent]
})

export class SpecificCalibrationModule {  }