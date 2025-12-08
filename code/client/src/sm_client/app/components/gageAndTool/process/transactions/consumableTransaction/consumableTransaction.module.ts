// MIGRATION: Replacing UI-Router with Angular Router
import { CommonModule } from '@angular/common';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core"; 
import { FormsModule } from '@angular/forms';
import { ConsumableTransaction } from './consumableTransaction.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { ConsumableInventoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/consumableInventoryFindForm/consumableInventoryFindForm.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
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
        TipAttributeDirectivesModule
        // MIGRATION: ConsumableTransaction removed - now standalone component
    ],
})

export class ConsumableTransactionModule {};

