import { NgModule  } from "@angular/core";
import { CommonModule } from '@angular/common';
import { NcWorkFlowHoldStatusPromptComponent } from './nc-work-flow-hold-status-prompt.component';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { FormsModule } from '@angular/forms';
import { DxCheckBoxModule } from 'devextreme-angular';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        DxCheckBoxModule,
        NcWorkFlowHoldStatusPromptComponent
    ],
    exports: [
        NcWorkFlowHoldStatusPromptComponent
    ],
})
export class NcUworkUflowUholdUstatusUpromptModule {}
