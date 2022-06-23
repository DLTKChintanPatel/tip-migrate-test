import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { criteriaStatusFormViewState } from './criteriaStatusFormView.state';
import { CriteriaStatusFormView } from './criteriaStatusFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipInfoDrilldownModule } from '../../../common/tipInfoDrilldownForm/tipInfoDrilldownForm.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    TipAttributeDirectivesModule,
    TipInfoDrilldownModule,
    UIRouterModule.forChild({
      states: [
        criteriaStatusFormViewState
      ]
    }),
  ],
  declarations: [CriteriaStatusFormView]
})
class CriteriaStatusFormViewModule { }

export { CriteriaStatusFormViewModule };
