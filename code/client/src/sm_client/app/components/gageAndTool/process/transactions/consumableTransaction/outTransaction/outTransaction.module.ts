import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { OutTransactionState } from ...;
import { OutTransaction } from './outTransaction.component';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";import { WorkOrderFindFormModule } from '../../../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { LocationFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module';
import { ProjectFindFormModule } from "../../../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { ContractFindFormModule } from "../../../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { DxHtmlEditorModule } from 'devextreme-angular';
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { TipDateFieldModule } from "../../../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    GridModule,
    DxHtmlEditorModule,
    WorkOrderFindFormModule,
    LocationFindFormModule,
    ProjectFindFormModule,
    ContractFindFormModule,
    TipAttributeDirectivesModule,
    TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [OutTransaction]
})
class OutTransactionModule { }

