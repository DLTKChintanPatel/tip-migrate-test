import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { CriteriaClassificationFormViewState } from './criteriaClassificationFormView.state';
import { CriteriaClassificationFormView } from './criteriaClassificationFormView.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common'; 
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    DxCheckBoxModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        CriteriaClassificationFormViewState
      ]
    }),
  ],
  declarations: [CriteriaClassificationFormView]
})
class CriteriaClassificationFormViewModule { }

export { CriteriaClassificationFormViewModule };