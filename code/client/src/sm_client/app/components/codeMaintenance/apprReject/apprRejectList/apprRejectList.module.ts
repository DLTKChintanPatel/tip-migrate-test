import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ApprRejectListState } from './apprRejectList.state';
import { ApprRejectList } from './apprRejectList.component';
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
        ApprRejectListState
      ]
    }),
  ],
  declarations: [ApprRejectList]
})
class ApprRejectListModule { }

export { ApprRejectListModule };