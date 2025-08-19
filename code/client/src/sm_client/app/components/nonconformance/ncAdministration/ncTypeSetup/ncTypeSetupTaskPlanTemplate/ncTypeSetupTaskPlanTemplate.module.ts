import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";

import { NcTypeSetupTaskPlanTemplate } from './ncTypeSetupTaskPlanTemplate.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { ncTypeSetupTaskPlanTemplateState } from ...;
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    DxHtmlEditorModule,
    TipAttachmentBarModule, 
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [NcTypeSetupTaskPlanTemplate],
  
})
class NcTypeSetupTaskPlanTemplateModule { }

export { NcTypeSetupTaskPlanTemplateModule };
