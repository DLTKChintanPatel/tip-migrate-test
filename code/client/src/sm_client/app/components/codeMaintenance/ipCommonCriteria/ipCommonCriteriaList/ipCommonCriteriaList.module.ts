import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ipCommonCriteriaListState } from './ipCommonCriteriaList.state';
import { IpCommonCriterialist } from './ipCommonCriteriaList.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        ipCommonCriteriaListState
      ]
    }),
  ],
  declarations: [IpCommonCriterialist]
})
class IpCommonCriteriaListModule { }

export { IpCommonCriteriaListModule };
