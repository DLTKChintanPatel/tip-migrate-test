import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";

import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { NcTaskCodeFindFormComponent } from "./ncTaskCodeFindForm.component";
import { FindFormTextAttachmentModule } from "../genericFindForm/findFormTextAttachment/findFormTextAttachment.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        TipAttributeDirectivesModule,
        FindFormTextAttachmentModule
    ],
    declarations: [
        NcTaskCodeFindFormComponent
    ],
    exports: [
        NcTaskCodeFindFormComponent
    ]
})
class NcTaskCodeFindFormModule { }

export { NcTaskCodeFindFormModule };