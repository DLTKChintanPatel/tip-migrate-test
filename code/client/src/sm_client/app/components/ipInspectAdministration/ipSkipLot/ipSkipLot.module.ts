import { CommonModule } from '@angular/common';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from '@angular/router';
import { IpSkipLotComponent } from './ipSkipLot.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { IpSkipLotFormViewModule } from './ipSkipLotFormView/ipSkipLotFormView.module';
import { IpSkipLotListModule } from './ipSkipLotList/ipSkipLotList.module';
import { IpSkipLotQueryModule } from './ipSkipLotQuery/ipSkipLotQuery.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        IpSkipLotQueryModule,
        IpSkipLotFormViewModule,
        IpSkipLotListModule
    ],
    declarations: [IpSkipLotComponent],
})

class IpSkipLotModule {  }

export { IpSkipLotModule };