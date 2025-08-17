import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { TipTwoPaneFormComponent } from "./tipTwoPaneForm.component";
import { TipAttributeDirectivesModule } from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ],
    declarations: [TipTwoPaneFormComponent],
    exports: [
        TipTwoPaneFormComponent
    ]
})
class TipTwoPaneFormModule { }

export { TipTwoPaneFormModule };