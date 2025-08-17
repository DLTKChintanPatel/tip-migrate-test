import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";

import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { DxCheckBoxModule } from 'devextreme-angular';
import { CaCodeFindFormComponent } from "./caCodeFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        DxCheckBoxModule,
        FindFormButtonRowModule,
        FindFormGridModule
    ],
    declarations: [
        CaCodeFindFormComponent
    ],
    exports: [
        CaCodeFindFormComponent
    ]
})
class CaCodeFindFormModule { }

export { CaCodeFindFormModule };