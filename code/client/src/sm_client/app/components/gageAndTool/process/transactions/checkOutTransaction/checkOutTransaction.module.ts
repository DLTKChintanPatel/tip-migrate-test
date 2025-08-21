import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { AssetNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { CheckOutTransactionComponent } from "./checkOutTransaction.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { OutByEmployeeModule } from "./outByEmployee/outByEmployee.module";
import { OutToCustomerModule } from "./outToCustomer/outToCustomer.module";
import { OutToSupplierModule } from "./outToSupplier/outToSupplier.module";
import { OutToTransferModule } from './outToTransfer/outToTransfer.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        LoginIdFindFormModule,
        AssetNumberFindFormModule,
        OutByEmployeeModule,
        OutToCustomerModule,
        OutToSupplierModule,
        OutToTransferModule,
        CheckOutTransactionComponent
    ],
})
export class CheckOutTransactionModule {}

