import { CommonModule } from '@angular/common';
// MIGRATION: UI-Router disabled during Angular Router migration
// 
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core'; 

import { ManufacturerFormViewModule } from './manufacturerFormView/manufacturerFormView.module';
import { ManufacturerqueryModule } from './manufacturerQuery/manufacturerQuery.module';
import { ManufacturerlistModule } from './manufacturerList/manufacturerList.module';
import { Manufacturer } from './manufacturer.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        ManufacturerqueryModule,
        ManufacturerFormViewModule,
        ManufacturerlistModule,
        Manufacturer
    ],
})

export class ManufacturerModule { };