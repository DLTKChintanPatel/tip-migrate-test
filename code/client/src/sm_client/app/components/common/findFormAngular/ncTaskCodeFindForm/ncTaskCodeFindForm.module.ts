import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { NcTaskCodeFindFormComponent } from "./ncTaskCodeFindForm.component";
import { FindFormTextAttachmentModule } from '../genericFindForm/findFormTextAttachment/findFormTextAttachment.module';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        FindFormModule,
        CommonModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        TipAttributeDirectivesModule,
        FindFormTextAttachmentModule,
        NcTaskCodeFindFormComponent
    ],
    exports: [
        NcTaskCodeFindFormComponent
    ],
})
class NcTaskCodeFindFormModule { }

export { NcTaskCodeFindFormModule };