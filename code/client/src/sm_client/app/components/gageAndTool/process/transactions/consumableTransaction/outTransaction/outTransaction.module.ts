import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { OutTransactionState } from './outTransaction.state';
import { OutTransaction } from './outTransaction.component';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { WorkOrderFindFormModule } from '../../../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { LocationFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module';
import { ProjectFindFormModule } from "../../../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { ContractFindFormModule } from "../../../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { DxHtmlEditorModule } from 'devextreme-angular';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    DxHtmlEditorModule,
    WorkOrderFindFormModule,
    LocationFindFormModule,
    ProjectFindFormModule,
    ContractFindFormModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        OutTransactionState
      ]
    }),
  ],
  declarations: [OutTransaction]
})
class OutTransactionModule { }

export { OutTransactionModule };