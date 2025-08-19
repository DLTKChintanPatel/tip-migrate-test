import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: State files will be converted to Angular Router routes
// import { tmSchedulingState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [TmSchedulingComponent],
})
export class TmSchedulingModule {}