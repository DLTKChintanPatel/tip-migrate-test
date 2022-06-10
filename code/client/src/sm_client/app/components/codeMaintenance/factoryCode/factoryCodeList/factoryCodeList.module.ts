import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { factoryCodeListState } from './factoryCodeList.state';
import { FactoryCodeList } from './factoryCodeList.component';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { CommonModule } from "@angular/common";

@NgModule({
    imports:[
        GridModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                factoryCodeListState
            ],
        }),
    ],
    declarations: [FactoryCodeList],
})

class FactoryCodeListModule { }

export { FactoryCodeListModule };