import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";

import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { CategoryCodeFindFormComponent } from "./categoryCodeFindForm.component";
import { DxCheckBoxModule } from 'devextreme-angular';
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
        CategoryCodeFindFormComponent
    ],
    exports: [
        CategoryCodeFindFormComponent
    ]
})
class CategoryCodeFindFormModule { }

export { CategoryCodeFindFormModule };