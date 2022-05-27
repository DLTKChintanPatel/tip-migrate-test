import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { UIRouterModule } from '@uirouter/angular';
import { PartCriticalityCodeQueryModule } from './partCriticalityCodeQuery/partCriticalityCodeQuery.module';
import { PartCriticalityCodeFormViewModule } from './partCriticalityCodeFormView/partCriticalityCodeFormView.module';
import { PartCriticalityCodeListModule } from './partCriticalityCodeList/partCriticalityCodeList.module';
import { partCriticalityCodeState } from './partCriticalityCode.state';
import { PartCriticalityCode } from './partCriticalityCode.component';

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                partCriticalityCodeState
            ]
        }),
        PartCriticalityCodeQueryModule,
        PartCriticalityCodeFormViewModule,
        PartCriticalityCodeListModule
    ],
    declarations: [PartCriticalityCode],
    entryComponents: [],
})

class PartCriticalityCodeModule { }

export { PartCriticalityCodeModule };