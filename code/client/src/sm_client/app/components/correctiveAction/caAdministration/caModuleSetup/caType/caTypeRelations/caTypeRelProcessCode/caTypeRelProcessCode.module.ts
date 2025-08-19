import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "../../../../../../tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { caTypeRelProcessCodeState } from ...;
import { CaTypeRelProcessCode } from "./caTypeRelProcessCode.component";
import { ProcessFindFormModule } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    ProcessFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ CaTypeRelProcessCode ],
  
})
class CaTypeRelProcessCodeModule { }

export { CaTypeRelProcessCodeModule };
