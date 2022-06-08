import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PartGroupQueryModule } from './partGroupQuery/partGroupQuery.module';
import { PartGroupFormViewModule } from './partGroupFormView/partGroupFormView.module';
import { PartGroupListModule } from './partGroupList/partGroupList.module';

@NgModule({
    imports: [
        CommonModule,
        PartGroupQueryModule,
        PartGroupFormViewModule,
        PartGroupListModule,
    ]
})

class PartGroupModule { }

export { PartGroupModule };