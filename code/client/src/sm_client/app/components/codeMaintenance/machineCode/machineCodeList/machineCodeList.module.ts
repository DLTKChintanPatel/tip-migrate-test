import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { machineCodeListState } from './machineCodeList.state';
import { MachineCodeList } from './machineCodeList.component';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        GridModule,
        UIRouterModule.forChild({
            states: [
                machineCodeListState
            ]
        }),
    ],
    declarations: [MachineCodeList]
})

class MachineCodeListModule { }

export { MachineCodeListModule };