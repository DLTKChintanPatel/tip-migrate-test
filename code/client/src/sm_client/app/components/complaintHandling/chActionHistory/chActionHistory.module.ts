import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { GenericHistoryModule } from "../../tipTypeParameterComponents/genericHistory/genericHistory.module";
import { ChActionHistoryComponent } from "./chActionHistory.component";
import { chActionHistoryState } from "./chActionHistory.state";

@NgModule({
    imports: [ 
        CommonModule,
        GenericHistoryModule,
        UIRouterModule.forChild({
            states: [
                chActionHistoryState
            ],
        }),
    ],
    declarations: [ChActionHistoryComponent]
})

export class ChActionHistoryModule {  }