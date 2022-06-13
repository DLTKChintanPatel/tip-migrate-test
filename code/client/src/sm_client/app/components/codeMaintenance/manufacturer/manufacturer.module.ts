import { CommonModule } from '@angular/common';
import { UIRouterModule } from '@uirouter/angular';
import { NgModule } from '@angular/core'; 

import { ManufacturerFormViewModule } from './manufacturerFormView/manufacturerFormView.module';
import { ManufacturerQueryModule } from './manufacturerQuery/manufacturerQuery.module';
import { ManufacturerListModule } from './manufacturerList/manufacturerList.module';
import { Manufacturer } from './manufacturer.component';
import { manufacturerState } from './manufacturer.state';

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                manufacturerState
            ]
        }),
        ManufacturerQueryModule,
        ManufacturerFormViewModule,
        ManufacturerListModule,
    ],
    declarations: [Manufacturer],
    entryComponents: [],
})

export class ManufacturerModule { };