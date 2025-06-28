import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { manufacturerListState } from './manufacturerList.state';
import { ManufacturerList } from './manufacturerList.component';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { CommonModule } from "@angular/common";

@NgModule({
    imports:[
        GridModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                manufacturerListState
            ],
        }),
    ],
    declarations: [ManufacturerList],
})

export class ManufacturerListModule { }