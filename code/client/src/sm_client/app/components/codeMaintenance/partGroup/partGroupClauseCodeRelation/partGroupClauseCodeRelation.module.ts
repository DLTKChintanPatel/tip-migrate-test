import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { partGroupClauseCodeRelationState } from "./partGroupClauseCodeRelation.state";
import { PartGroupClauseCodeRelation } from "./partGroupClauseCodeRelation.component";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxHtmlEditorModule } from "devextreme-angular";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                partGroupClauseCodeRelationState
            ]
        }),
        GridModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule
    ],
    declarations: [ PartGroupClauseCodeRelation ]
})

export class PartGroupClauseCodeRelationModule {};