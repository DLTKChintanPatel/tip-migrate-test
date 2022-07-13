import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { consumableInventoryFormViewState } from './consumableInventoryFormView.state';
import { ConsumableInventoryFormView } from './consumableInventoryFormView.component';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { CommonModule } from '@angular/common';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from '../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { ConsumableItemFindFormModule } from "../../../../common/findFormAngular/consumableItemFindForm/consumableItemFindForm.module";

@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TipAttributeDirectivesModule,
    DxHtmlEditorModule,
    TipAttachmentBarModule,
    ConsumableItemFindFormModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        consumableInventoryFormViewState
      ]
    }),
  ],
  declarations: [ConsumableInventoryFormView]
})
class ConsumableInventoryFormViewModule { }

export { ConsumableInventoryFormViewModule };
