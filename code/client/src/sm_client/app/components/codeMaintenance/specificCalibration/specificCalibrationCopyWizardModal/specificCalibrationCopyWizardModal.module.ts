import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { SpecificCalibrationCopyWizardModalComponent } from "./specificCalibrationCopyWizardModal.component";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                /* specificCalibrationCopyWizardModalState, */
            ],
        }),
        AssetNumberFindFormModule,
    ],
    declarations: [SpecificCalibrationCopyWizardModalComponent],
    exports: [SpecificCalibrationCopyWizardModalComponent],
})

export class SpecificCalibrationCopyWizardModalModule {  }