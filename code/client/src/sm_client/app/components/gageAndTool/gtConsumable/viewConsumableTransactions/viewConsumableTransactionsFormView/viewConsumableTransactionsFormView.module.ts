import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { viewConsumableTransactionsFormViewState } from './viewConsumableTransactionsFormView.state';
import { ViewConsumableTransactionsFormView } from './viewConsumableTransactionsFormView.component';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { DxHtmlEditorModule } from 'devextreme-angular';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    DxHtmlEditorModule,
    UIRouterModule.forChild({
      states: [
        viewConsumableTransactionsFormViewState
      ]
    }),
  ],
  declarations: [ViewConsumableTransactionsFormView]
})
class ViewConsumableTransactionsFormViewModule { }

export { ViewConsumableTransactionsFormViewModule };
