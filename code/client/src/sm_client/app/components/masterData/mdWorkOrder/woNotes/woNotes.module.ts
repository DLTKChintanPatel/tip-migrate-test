import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { WONotesComponent } from "./woNotes.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { woNotesState } from ...;


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipAttachmentBarModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
    ],
    declarations: [
        WONotesComponent
    ],
    
})
class WONotesModule {};

export { WONotesModule };