import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { criteriaStatusQueryState } from './criteriaStatusQuery.state';
import { CriteriaStatusQuery } from './criteriaStatusQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import {dataServiceProvider} from '../../../../common/ajs-upgraded-providers';
import { CommonModule } from "@angular/common";
import { TipHelpModalModule } from 'src/sm_client/app/components/common/modalHelpDocAngular/tipHelpModal.module';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    TipHelpModalModule,
    UIRouterModule.forChild({
      states: [
        criteriaStatusQueryState
      ]
    }),
  ],
  declarations: [CriteriaStatusQuery],
  providers: [dataServiceProvider]
})
class CriteriaStatusQueryModule { }

export { CriteriaStatusQueryModule };
