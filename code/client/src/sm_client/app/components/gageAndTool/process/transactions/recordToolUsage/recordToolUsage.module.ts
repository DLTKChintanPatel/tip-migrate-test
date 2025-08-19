// MIGRATION: Replacing UI-Router with Angular Routerimport { CommonModule } from '@angular/common';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from '@angular/core'; 
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { RecordToolUsage } from './recordToolUsage.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { RecordToolUsageState } from ...;
import { GridModule } from "../../../../tipBasicComponents/grid/grid.module";
import { WorkOrderFindFormModule } from '../../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { AssetNumberFindFormModule } from '../../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { OperationFindFormModule } from '../../../../common/findFormAngular/operationFindForm/operationFindForm.module';
import { StepOrderFindFormModule } from "../../../../common/findFormAngular/stepOrderFindForm/stepOrderFindForm.module";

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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [RecordToolUsage],
    
})

