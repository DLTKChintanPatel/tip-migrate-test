import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";

import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { SupplierFindFormComponent } from "./supplierFindForm.component";
import { DxCheckBoxModule } from 'devextreme-angular';
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        DxCheckBoxModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        TipAttributeDirectivesModule,
        TipDateFieldModule
    ],
    declarations: [
        SupplierFindFormComponent
    ],
    exports: [
        SupplierFindFormComponent
    ]
})
class SupplierFindFormModule { }

export { SupplierFindFormModule };