import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { criteriaStatusQueryState } from './criteriaStatusQuery.state';
import { CriteriaStatusQuery } from './criteriaStatusQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        criteriaStatusQueryState
      ]
    }),
  ],
  declarations: [CriteriaStatusQuery]
})
class CriteriaStatusQueryModule { }

export { CriteriaStatusQueryModule };
