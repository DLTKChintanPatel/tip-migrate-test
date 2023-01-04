import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from '@uirouter/angular';

import { CustomerTypeQueryModule } from './customerTypeQuery/customerTypeQuery.module';
import { CustomerTypeFormViewModule } from './customerTypeFormView/customerTypeFormView.module';
import { CustomerTypeListModule } from './customerTypeList/customerTypeList.module';
import { CustomerType } from './customerType.component';
import { customerTypeState } from './customerType.state';

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                customerTypeState,
            ],
        }),
        CustomerTypeQueryModule,
        CustomerTypeFormViewModule,
        CustomerTypeListModule,
    ],
    declarations: [CustomerType],
    entryComponents: [],
})

export class CustomerTypeModule { };