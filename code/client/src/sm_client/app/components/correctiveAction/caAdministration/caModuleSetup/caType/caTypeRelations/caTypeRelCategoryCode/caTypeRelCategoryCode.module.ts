import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "../../../../../../tipBasicComponents/grid/grid.module";
import { caTypeRelCategoryCodeState } from "./caTypeRelCategoryCode.state";
import { CaTypeRelCategoryCode } from "./caTypeRelCategoryCode.component";
import { CategoryCodeFindFormModule } from "../../../../../../common/findFormAngular/categoryCodeFindForm/categoryCodeFindForm.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    CategoryCodeFindFormModule,
    UIRouterModule.forChild({
      states: [
        caTypeRelCategoryCodeState
      ]
    }),
  ],
  declarations: [ CaTypeRelCategoryCode ],
  entryComponents: []
})
class CaTypeRelCategoryCodeModule { }

export { CaTypeRelCategoryCodeModule };
