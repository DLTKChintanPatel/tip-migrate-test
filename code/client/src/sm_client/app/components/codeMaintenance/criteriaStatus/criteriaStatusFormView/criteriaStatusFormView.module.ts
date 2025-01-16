import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { criteriaStatusFormViewState } from './criteriaStatusFormView.state';
import { CriteriaStatusFormView } from './criteriaStatusFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipInfoDrilldownModule } from '../../../common/tipInfoDrilldown/tipInfoDrilldown.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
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
