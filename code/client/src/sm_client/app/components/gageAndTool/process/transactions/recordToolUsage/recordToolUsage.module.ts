// MIGRATION: Replacing UI-Router with Angular Router
import { CommonModule } from '@angular/common';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core"; 
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { RecordToolUsage } from './recordToolUsage.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { WorkOrderFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { AssetNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { OperationFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module';
import { StepOrderFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/stepOrderFindForm/stepOrderFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        WorkOrderFindFormModule,
        AssetNumberFindFormModule,
        OperationFindFormModule,
        StepOrderFindFormModule,
        TipAttributeDirectivesModule,
        RecordToolUsage,
    ],
})
export class RecordToolUsageModule {}

