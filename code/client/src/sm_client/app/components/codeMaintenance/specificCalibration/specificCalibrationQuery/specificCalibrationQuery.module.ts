import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { SkillLevelFindFormModule } from "../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { ToolTypeFindFormModule } from "../../../common/findFormAngular/toolTypeFindForm/toolTypeFindForm.module";
import { SpecificCalibrationQueryComponent } from "./specificCalibrationQuery.component";
import { specificCalibrationQueryState } from "./specificCalibrationQuery.state";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                specificCalibrationQueryState,
            ],
        }),
        SkillLevelFindFormModule,
        ToolTypeFindFormModule,
        AssetNumberFindFormModule,
        GenericCodeMaintenanceQueryButtonRowModule,
    ],
    declarations: [SpecificCalibrationQueryComponent]
})

export class SpecificCalibrationQueryModule {  }