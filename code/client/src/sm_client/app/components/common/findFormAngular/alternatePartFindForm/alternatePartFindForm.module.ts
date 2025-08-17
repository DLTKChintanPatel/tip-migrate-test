import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";

import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { AlternatePartFindFormComponent } from "./alternatePartFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { ManufacturerFindFormModule } from "../manufacturerFindForm/manufacturerFindForm.module";
import { PartNumberFindFormModule } from "../partNumberFindForm/partNumberFindForm.module";
import { TipInfoDrilldownModule } from "../../tipInfoDrilldown/tipInfoDrilldown.module";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        DxCheckBoxModule,
        ManufacturerFindFormModule,
        PartNumberFindFormModule,
        TipInfoDrilldownModule,
        TipAttributeDirectivesModule
    ],
    declarations: [
        AlternatePartFindFormComponent
    ],
    exports: [
        AlternatePartFindFormComponent
    ]
})
class AlternatePartFindFormModule { }

export { AlternatePartFindFormModule };