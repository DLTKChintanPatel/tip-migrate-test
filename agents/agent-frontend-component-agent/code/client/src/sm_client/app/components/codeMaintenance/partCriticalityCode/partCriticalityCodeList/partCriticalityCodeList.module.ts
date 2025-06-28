import { NgModule } from '@angular/core';
import { UIRouterModule } from '@uirouter/angular';

import { partCriticalityCodeListState } from './partCriticalityCodeList.state';
import { PartCriticalityCodeList } from './partCriticalityCodeList.component';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        GridModule,
        UIRouterModule.forChild({
            states: [
                partCriticalityCodeListState
            ]
        }),
    ],
    declarations: [PartCriticalityCodeList]
})

class PartCriticalityCodeListModule { }

export { PartCriticalityCodeListModule };