import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { ReassigneeFindFormModule } from "../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { sfeNcApprovalsState } from ...;



@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        ReassigneeFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
})
