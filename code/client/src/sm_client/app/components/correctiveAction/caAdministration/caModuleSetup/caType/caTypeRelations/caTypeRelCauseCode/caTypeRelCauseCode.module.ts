import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "../../../../../../tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { caTypeRelCauseCodeState } from ...;
import { CaTypeRelCauseCode } from "./caTypeRelCauseCode.component";
import { CauseCodeFindFormModule } from "../../../../../../common/findFormAngular/causeCodeFindForm/causeCodeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    CauseCodeFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ CaTypeRelCauseCode ],
  
})
class CaTypeRelCauseCodeModule { }

export { CaTypeRelCauseCodeModule };
