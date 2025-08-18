import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { viewConsumableTransactionsFormViewState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ViewConsumableTransactionsFormView]
})
class ViewConsumableTransactionsFormViewModule { }

export { ViewConsumableTransactionsFormViewModule };
