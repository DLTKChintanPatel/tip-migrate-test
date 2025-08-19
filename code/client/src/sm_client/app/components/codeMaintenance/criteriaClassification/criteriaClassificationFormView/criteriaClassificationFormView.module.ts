import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { CriteriaClassificationFormViewState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [CriteriaClassificationFormView]
})
class CriteriaClassificationFormViewModule { }

export { CriteriaClassificationFormViewModule };