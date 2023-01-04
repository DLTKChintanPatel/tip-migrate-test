import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { NcTypeSetupTaskPlanTemplate } from './ncTypeSetupTaskPlanTemplate.component';
import { ncTypeSetupTaskPlanTemplateState } from './ncTypeSetupTaskPlanTemplate.state';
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
    UIRouterModule.forChild({
      states: [
        ncTypeSetupTaskPlanTemplateState
      ]
    }),
  ],
  declarations: [NcTypeSetupTaskPlanTemplate],
  entryComponents: []
})
class NcTypeSetupTaskPlanTemplateModule { }

export { NcTypeSetupTaskPlanTemplateModule };
