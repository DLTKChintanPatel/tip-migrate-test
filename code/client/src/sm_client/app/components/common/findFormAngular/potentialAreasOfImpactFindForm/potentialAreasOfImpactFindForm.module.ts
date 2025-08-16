import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";

import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { PotentialAreasOfImpactFindFormComponent } from "./potentialAreasOfImpactFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        FindFormButtonRowModule,
        FindFormGridModule
    ],
    declarations: [
        PotentialAreasOfImpactFindFormComponent
    ],
    exports: [
        PotentialAreasOfImpactFindFormComponent
    ]
})
class PotentialAreasOfImpactFindFormModule { }

export { PotentialAreasOfImpactFindFormModule };