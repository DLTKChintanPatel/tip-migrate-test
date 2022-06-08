import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { factoryCodeListState } from './factoryCodeList.state';
import { FactoryCodeList } from './factoryCodeList.component';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';

@NgModule({
    imports:[
        GridModule,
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