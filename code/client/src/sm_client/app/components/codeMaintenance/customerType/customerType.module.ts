import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router disabled during Angular Router migration
// import { } from "@uirouter/angular";

import { CustomerTypeQueryModule } from './customerTypeQuery/customerTypeQuery.module';
import { CustomerTypeFormViewModule } from './customerTypeFormView/customerTypeFormView.module';
import { CustomerTypeListModule } from './customerTypeList/customerTypeList.module';
import { CustomerType } from './customerType.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { customerTypeState } from ...;

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CustomerTypeQueryModule,
        CustomerTypeFormViewModule,
        CustomerTypeListModule
    ],
    declarations: [CustomerType],
    
})

export class CustomerTypeModule { };