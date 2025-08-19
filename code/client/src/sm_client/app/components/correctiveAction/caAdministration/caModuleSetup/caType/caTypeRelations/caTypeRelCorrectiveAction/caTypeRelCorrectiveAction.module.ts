import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "../../../../../../tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { caTypeRelCorrectiveActionState } from ...;
import { CaTypeRelCorrectiveAction } from "./caTypeRelCorrectiveAction.component";
import { CaCodeFindFormModule } from "../../../../../../common/findFormAngular/caCodeFindForm/caCodeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    CaCodeFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ CaTypeRelCorrectiveAction ],
  
})
class CaTypeRelCorrectiveActionModule { }

export { CaTypeRelCorrectiveActionModule };
