import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router disabled during Angular Router migration
// 
import { CustomertypequeryModule } from './customerTypeQuery/customerTypeQuery.module';
import { CustomerTypeFormViewModule } from './customerTypeFormView/customerTypeFormView.module';
import { CustomertypelistModule } from './customerTypeList/customerTypeList.module';
import { CustomerType } from './customerType.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        CustomertypequeryModule,
        CustomerTypeFormViewModule,
        CustomertypelistModule,
        CustomerType
    ],
})

export class CustomerTypeModule {};