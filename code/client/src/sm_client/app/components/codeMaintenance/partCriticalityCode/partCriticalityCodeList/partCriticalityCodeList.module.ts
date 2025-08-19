import { NgModule } from '@angular/core';
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router disabled during Angular Router migration
// import { } from "@uirouter/angular";

// MIGRATION: State files will be converted to Angular Router routes
// import { partCriticalityCodeListState } from ...;
import { PartCriticalityCodeList } from './partCriticalityCodeList.component';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [PartCriticalityCodeList]
})

class PartCriticalityCodeListModule { }

export { PartCriticalityCodeListModule };