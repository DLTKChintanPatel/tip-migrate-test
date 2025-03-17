import { CommonModule } from '@angular/common';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from '@uirouter/angular';
import { NgModule } from '@angular/core'; 
import { FormsModule } from '@angular/forms';
import { ConsumableTransaction } from './consumableTransaction.component';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { LoginIdFindFormModule } from '../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { ConsumableInventoryFindFormModule } from "../../../../common/findFormAngular/consumableInventoryFindForm/consumableInventoryFindForm.module";
import { ConsumableTransactionState } from './consumableTransaction.state';
import { InTransactionModule } from './inTransaction/inTransaction.module';
import { OutTransactionModule } from './outTransaction/outTransaction.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        InTransactionModule,
        OutTransactionModule,
        LoginIdFindFormModule,
        ConsumableInventoryFindFormModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                ConsumableTransactionState
            ]
        }),
    ],
    declarations: [ConsumableTransaction],
    
})

export class ConsumableTransactionModule { };

