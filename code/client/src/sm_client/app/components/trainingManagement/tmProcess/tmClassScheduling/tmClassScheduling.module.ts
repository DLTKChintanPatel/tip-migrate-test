import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: State files will be converted to Angular Router routes
// import { tmClassSchedulingState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [TmClassSchedulingComponent],
})
export class TmClassSchedulingModule {}