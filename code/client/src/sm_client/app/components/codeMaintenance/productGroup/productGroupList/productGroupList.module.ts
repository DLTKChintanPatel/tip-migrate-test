import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ProductGroupListState } from './productGroupList.state';
import { ProductGroupList } from './productGroupList.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common'; 
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    FormsModule,
    DxCheckBoxModule,
    CommonModule,
    TipAttributeDirectivesModule,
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