import { CommonModule } from '@angular/common';
import { UIRouterModule } from '@uirouter/angular';
import { NgModule } from '@angular/core'; 
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { RecordToolUsage } from './recordToolUsage.component';
import { RecordToolUsageState } from './recordToolUsage.state';
import { GridModule } from "../../../../tipBasicComponents/grid/grid.module";
import { WorkOrderFindFormModule } from '../../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { AssetNumberFindFormModule } from '../../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { OperationFindFormModule } from '../../../../common/findFormAngular/operationFindForm/operationFindForm.module';
import { StepOrderFindFormModule } from "../../../../common/findFormAngular/stepOrderFindForm/stepOrderFindForm.module";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        WorkOrderFindFormModule,
        AssetNumberFindFormModule,
        OperationFindFormModule,
        StepOrderFindFormModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                RecordToolUsageState
            ]
        }),
    ],
    declarations: [RecordToolUsage],
    entryComponents: [],
})

export class RecordToolUsageModule { };