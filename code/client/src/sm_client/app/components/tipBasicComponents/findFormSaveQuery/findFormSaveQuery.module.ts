import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";

import { FindFormSaveQueryComponent } from "./findFormSaveQuery.component";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule],
    declarations: [
        FindFormSaveQueryComponent
    ],
    exports: [
        FindFormSaveQueryComponent
    ]
})
class FindFormSaveQueryModule { }

export { FindFormSaveQueryModule };