import { CommonModule } from '@angular/common';

import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from '@uirouter/angular';
import { dataServiceProvider } from 'src/sm_client/app/common/ajs-upgraded-providers';
import { IpSkipLot } from './ipSkipLot.component';
import { ipSkipLotState } from './ipSkipLot.state';
import { IpSkipLotFormViewModule } from './ipSkipLotFormView/ipSkipLotFormView.module';
import { IpSkipLotListModule } from './ipSkipLotList/ipSkipLotList.module';
import { IpSkipLotQueryModule } from './ipSkipLotQuery/ipSkipLotQuery.module';
@NgModule({
    imports: [
        CommonModule,
        UIRouterModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                ipSkipLotState
            ]
        }),
        IpSkipLotQueryModule,
        IpSkipLotFormViewModule,
        IpSkipLotListModule
    ],
    declarations: [IpSkipLot]
})

class IpSkipLotModule {  }

export { IpSkipLotModule };