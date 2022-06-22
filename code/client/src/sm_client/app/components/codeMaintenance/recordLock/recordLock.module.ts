import { CommonModule } from '@angular/common';
import { UIRouterModule } from '@uirouter/angular';
import { NgModule } from '@angular/core'; 

import { RecordLockFormViewModule } from './recordLockFormView/recordLockFormView.module';
import { RecordLockQueryModule } from './recordLockQuery/recordLockQuery.module';
import { RecordLockListModule } from './recordLockList/recordLockList.module';
import { RecordLock } from './recordLock.component';
import { recordLockState } from './recordLock.state';

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                recordLockState,
            ],
        }),
        RecordLockFormViewModule,
        RecordLockQueryModule,
        RecordLockListModule,
    ],
    declarations: [RecordLock],
    entryComponents: [],
})

export class RecordLockModule { };