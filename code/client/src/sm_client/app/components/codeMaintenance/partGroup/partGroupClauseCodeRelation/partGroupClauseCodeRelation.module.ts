import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { partGroupClauseCodeRelationState } from ...;
import { PartGroupClauseCodeRelation } from "./partGroupClauseCodeRelation.component";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxHtmlEditorModule } from "devextreme-angular";


@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule
    ],
    declarations: [ PartGroupClauseCodeRelation ]
})

export class PartGroupClauseCodeRelationModule {};