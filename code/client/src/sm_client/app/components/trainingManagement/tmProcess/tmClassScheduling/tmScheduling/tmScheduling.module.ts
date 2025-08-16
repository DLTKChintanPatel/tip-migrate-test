import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { tmSchedulingState } from "./tmScheduling.state";
import { TmSchedulingComponent } from "./tmScheduling.component";
import { GridModule } from "../../../../tipBasicComponents/grid/grid.module";
import { ExpiredSkillSearchFormModule } from "../../../../common/findFormAngular/expiredSkillSearchForm/expiredSkillSearchForm.module";
import { PersonnelIdFindFormModule } from "../../../../common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module";
import { TipAttachmentBarModule } from "../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipAttributeDirectivesModule } from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxTextBoxModule, DxHtmlEditorModule } from "devextreme-angular";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        ExpiredSkillSearchFormModule,
        PersonnelIdFindFormModule,
        TipAttachmentBarModule,
        TipAttributeDirectivesModule,
        DxTextBoxModule,
        DxHtmlEditorModule,
        UIRouterModule.forChild({
          states: [tmSchedulingState]
        }),
    ],
    declarations: [TmSchedulingComponent],
})
export class TmSchedulingModule {}