import { CommonModule } from '@angular/common';
import { UIRouterModule } from '@uirouter/angular';
import { NgModule } from '@angular/core';

import { ProcessCodeQueryModule } from './processCodeQuery/processCodeQuery.module'
import { ProcessCodeFormViewModule } from './processCodeFormView/processCodeFormView.module';
import { ProcessCodeListModule } from './processCodeList/processCodeList.module';
import { ProcessCode } from './processCode.component';
import { processCodeState } from './processCode.state';

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                processCodeState
            ]
        }),
        ProcessCodeQueryModule,
        ProcessCodeFormViewModule,
        ProcessCodeListModule,
    ],
    declarations: [ProcessCode],
    entryComponents: [],
})

export class ProcessCodeModule { }; 