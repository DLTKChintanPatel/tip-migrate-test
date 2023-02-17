import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { WONotesComponent } from "./woNotes.component";
import { woNotesState } from "./woNotes.state";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipAttachmentBarModule,
        UIRouterModule.forChild({
            states: [
                woNotesState
              ]
        })

    ],
    declarations: [
        WONotesComponent
    ],
    entryComponents: []
})
class WONotesModule {};

export { WONotesModule };