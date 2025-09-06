import { CommonModule } from '@angular/common';
// MIGRATION: UI-Router removed

// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import { NgModule } from '@angular/core';
import { RouterModule } from "@angular/router";

import { ProcesscodequeryModule } from './processCodeQuery/processCodeQuery.module'
import { ProcessCodeFormViewModule } from './processCodeFormView/processCodeFormView.module';
import { ProcesscodelistModule } from './processCodeList/processCodeList.module';
import { ProcessCode } from './processCode.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        ProcesscodequeryModule, ProcessCodeFormViewModule,
        ProcesscodelistModule,
        ProcessCode
    ],
})

export class ProcessCodeModule {}; 