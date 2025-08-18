import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { consumableItemFormViewState } from ...;
import { ConsumableItemFormView } from './consumableItemFormView.component';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { CommonModule } from '@angular/common';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from '../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { ManufacturerFindFormModule } from "../../../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    TipAttributeDirectivesModule,
    DxHtmlEditorModule,
    ManufacturerFindFormModule,
    TipAttachmentBarModule,
    GenericCodeMaintenanceFormViewModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ConsumableItemFormView]
})
class ConsumableItemFormViewModule { }

export { ConsumableItemFormViewModule };
