import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router disabled during Angular Router migration
// import { } from "@uirouter/angular";
import { PartCriticalityCodeQueryModule } from './partCriticalityCodeQuery/partCriticalityCodeQuery.module';
import { PartCriticalityCodeFormViewModule } from './partCriticalityCodeFormView/partCriticalityCodeFormView.module';
import { PartCriticalityCodeListModule } from './partCriticalityCodeList/partCriticalityCodeList.module';
// MIGRATION: State files will be converted to Angular Router routes
// import { partCriticalityCodeState } from ...;
import { PartCriticalityCode } from './partCriticalityCode.component';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        PartCriticalityCodeQueryModule,
        PartCriticalityCodeFormViewModule,
        PartCriticalityCodeListModule
    ],
    declarations: [PartCriticalityCode],
    
})

class PartCriticalityCodeModule { }

export { PartCriticalityCodeModule };