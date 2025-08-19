import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { gtProcessIdentState } from ...;
import { GtProcessIdent } from './gtProcessIdent.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TipZoomMemoFormModule,
    TipQaUiModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [GtProcessIdent]
})
class GtProcessIdentModule { }

export { GtProcessIdentModule };
