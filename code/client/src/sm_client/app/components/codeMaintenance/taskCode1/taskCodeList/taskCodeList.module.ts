import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TaskCodeListState } from './taskCodeList.state';
import { TaskCodeList } from './taskCodeList.component';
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
        TaskCodeListState
      ]
    }),
  ],
  declarations: [TaskCodeList]
})
class TaskCodeListModule { }

export { TaskCodeListModule };