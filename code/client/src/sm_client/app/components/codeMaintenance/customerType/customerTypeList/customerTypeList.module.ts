import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { customerTypeListState } from './customerTypeList.state';
import { CustomerTypeList } from './customerTypeList.component';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { CommonModule } from "@angular/common";

@NgModule({
    imports:[
        GridModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                customerTypeListState
            ],
        }),
    ],
    declarations: [CustomerTypeList],
})

export class CustomerTypeListModule { }