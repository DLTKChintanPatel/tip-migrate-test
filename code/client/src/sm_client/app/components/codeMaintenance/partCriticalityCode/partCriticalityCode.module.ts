import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { UIRouterModule } from '@uirouter/angular';
import { PartCriticalityCodeQueryModule } from './partCriticalityCodeQuery/partCriticalityCodeQuery.module';
import { PartCriticalityCodeFormViewModule } from './partCriticalityCodeFormView/partCriticalityCodeFormView.module';

@NgModule({
    imports: [
        CommonModule,
        PartCriticalityCodeQueryModule,
        PartCriticalityCodeFormViewModule
    ]
})

class PartCriticalityCodeModule { }

export { PartCriticalityCodeModule };