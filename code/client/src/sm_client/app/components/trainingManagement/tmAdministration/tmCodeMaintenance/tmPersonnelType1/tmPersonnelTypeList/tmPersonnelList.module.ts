import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TmPersonnelTypeListState } from './tmPersonnelTypeList.state';
import { TmPersonnelTypeList } from './tmPersonnelTypeList.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common'; 
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    FormsModule,
    DxCheckBoxModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        TmPersonnelTypeListState
      ]
    }),
  ],
  declarations: [TmPersonnelTypeList]
})
class TmPersonnelTypeListModule { }

export { TmPersonnelTypeListModule };