// MIGRATION: Replacing UI-Router with Angular Routerimport { CommonModule } from '@angular/common';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from '@angular/core'; 
import { FormsModule } from '@angular/forms';
import { ConsumableTransaction } from './consumableTransaction.component';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { LoginIdFindFormModule } from '../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { ConsumableInventoryFindFormModule } from "../../../../common/findFormAngular/consumableInventoryFindForm/consumableInventoryFindForm.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { ConsumableTransactionState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ConsumableTransaction],
    
})

export class ConsumableTransactionModule { };

