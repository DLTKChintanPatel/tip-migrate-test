import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PartGroupQueryModule } from './partGroupQuery/partGroupQuery.module';

@NgModule({
    imports: [
        CommonModule,
        PartGroupQueryModule,
    ]
})

class PartGroupModule { }

export { PartGroupModule };