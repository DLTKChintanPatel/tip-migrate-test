import { CommonModule } from '@angular/common';
// MIGRATION: UI-Router disabled during Angular Router migration
// 
import { NgModule } from '@angular/core';
import { RouterModule } from "@angular/router"; 

import { RecordLockFormViewModule } from './recordLockFormView/recordLockFormView.module';
import { RecordLockQueryModule } from './recordLockQuery/recordLockQuery.module';
import { RecordLockListModule } from './recordLockList/recordLockList.module';
import { RecordLock } from './recordLock.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        RecordLockFormViewModule,
        RecordLockQueryModule,
        RecordLockListModule
    ],
    declarations: [RecordLock],
    
})

export class RecordLockModule { };