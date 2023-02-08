import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { angularPartGroupClauseCodeRelationState } from "./angularPartGroupClauseCodeRelation.state";
import { AngularPartGroupClauseCodeRelation } from "./angularPartGroupClauseCodeRelation.component";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxHtmlEditorModule } from "devextreme-angular";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                angularPartGroupClauseCodeRelationState
            ]
        }),
        GridModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule
    ],
    declarations: [ AngularPartGroupClauseCodeRelation ]
})

export class AngularPartGroupClauseCodeRelationModule {};