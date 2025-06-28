import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { tmClassSchedulingState } from "./tmClassScheduling.state";
import { TmClassSchedulingComponent } from "./tmClassScheduling.component";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TmClassModule } from "./tmClass/tmClass.module";
import { ClassSchedulingListModule } from "./classSchedulingList/classSchedulingList.module";
import { TmSchedulingModule } from "./tmScheduling/tmScheduling.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        ClassSchedulingListModule,
        TmClassModule,
        TmSchedulingModule,
        UIRouterModule.forChild({
          states: [tmClassSchedulingState]
        }),
    ],
    declarations: [TmClassSchedulingComponent],
})
export class TmClassSchedulingModule {}