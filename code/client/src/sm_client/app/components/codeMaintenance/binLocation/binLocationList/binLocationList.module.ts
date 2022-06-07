import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { BinLocationListState } from './binLocationList.state';
import { BinLocationList } from './binLocationList.component';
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
        BinLocationListState
      ]
    }),
  ],
  declarations: [BinLocationList]
})
class BinLocationListModule { }

export { BinLocationListModule };