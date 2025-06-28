import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { tmSchedulingState } from "./tmScheduling.state";
import { TmSchedulingComponent } from "./tmScheduling.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { ExpiredSkillSearchFormModule } from "src/sm_client/app/components/common/findFormAngular/expiredSkillSearchForm/expiredSkillSearchForm.module";
import { PersonnelIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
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