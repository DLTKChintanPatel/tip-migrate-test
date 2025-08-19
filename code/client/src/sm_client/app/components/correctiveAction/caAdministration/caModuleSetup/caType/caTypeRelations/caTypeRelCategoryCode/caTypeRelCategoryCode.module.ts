import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "../../../../../../tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { caTypeRelCategoryCodeState } from ...;
import { CaTypeRelCategoryCode } from "./caTypeRelCategoryCode.component";
import { CategoryCodeFindFormModule } from "../../../../../../common/findFormAngular/categoryCodeFindForm/categoryCodeFindForm.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    CategoryCodeFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ CaTypeRelCategoryCode ],
  
})
class CaTypeRelCategoryCodeModule { }

export { CaTypeRelCategoryCodeModule };
