import { CommonModule } from '@angular/common';
// MIGRATION: UI-Router disabled during Angular Router migration
// import { } from '@uirouter/angular';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core'; 

import { ManufacturerFormViewModule } from './manufacturerFormView/manufacturerFormView.module';
import { ManufacturerQueryModule } from './manufacturerQuery/manufacturerQuery.module';
import { ManufacturerListModule } from './manufacturerList/manufacturerList.module';
import { Manufacturer } from './manufacturer.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { manufacturerState } from ...;

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ManufacturerQueryModule,
        ManufacturerFormViewModule,
        ManufacturerListModule
    ],
    declarations: [Manufacturer],
    
})

export class ManufacturerModule { };