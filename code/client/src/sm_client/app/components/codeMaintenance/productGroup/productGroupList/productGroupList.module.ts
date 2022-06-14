import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ProductGroupListState } from './productGroupList.state';
import { ProductGroupList } from './productGroupList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        ProductGroupListState
      ]
    }),
  ],
  declarations: [ProductGroupList]
})
class ProductGroupListModule { }

export { ProductGroupListModule };