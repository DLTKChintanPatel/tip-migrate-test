import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { CaStdTextsFindFormComponent } from "./caStdTextsFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { FindFormTextAttachmentModule } from '../genericFindForm/findFormTextAttachment/findFormTextAttachment.module';

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        CommonModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        FindFormTextAttachmentModule,
        CaStdTextsFindFormComponent  // Import standalone component
    ],
    declarations: [
        // CaStdTextsFindFormComponent removed - standalone components cannot be declared
    ],
    exports: [
        CaStdTextsFindFormComponent
    ],
})
export class CaStdTextsFindFormModule {}