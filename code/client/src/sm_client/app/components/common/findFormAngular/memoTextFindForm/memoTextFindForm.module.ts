import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { FindFormTextAttachmentModule } from "../genericFindForm/findFormTextAttachment/findFormTextAttachment.module";
import { MemoTextFindFormComponent } from "./memoTextFindForm.component";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        GridModule,
        FindFormTextAttachmentModule
    ],
    declarations: [
        MemoTextFindFormComponent
    ],
    exports: [
        MemoTextFindFormComponent
    ],
})
class MemoTextFindFormModule { }

export { MemoTextFindFormModule };