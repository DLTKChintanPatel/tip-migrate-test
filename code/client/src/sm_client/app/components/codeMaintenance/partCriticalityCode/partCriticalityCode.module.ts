import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { UIRouterModule } from '@uirouter/angular';
import { PartCriticalityCodeQueryModule } from './partCriticalityCodeQuery/partCriticalityCodeQuery.module';

@NgModule({
    imports: [
        CommonModule,
        PartCriticalityCodeQueryModule
    ]
})

class PartCriticalityCodeModule { }

export { PartCriticalityCodeModule };