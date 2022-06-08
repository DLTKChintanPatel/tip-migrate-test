import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PartGroupQueryModule } from './partGroupQuery/partGroupQuery.module';
import { PartGroupFormViewModule } from './partGroupFormView/partGroupFormView.module';

@NgModule({
    imports: [
        CommonModule,
        PartGroupQueryModule,
        PartGroupFormViewModule,
    ]
})

class PartGroupModule { }

export { PartGroupModule };