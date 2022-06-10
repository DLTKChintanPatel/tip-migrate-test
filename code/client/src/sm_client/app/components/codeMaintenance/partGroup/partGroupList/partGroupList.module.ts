import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { CommonModule } from "@angular/common";

import { partGroupListState } from './partGroupList.state';
import { PartGroupList } from './partGroupList.component';

@NgModule({
    imports:[
        GridModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                partGroupListState
            ],
        }),
    ],
    declarations: [PartGroupList],
})

class PartGroupListModule { }

export { PartGroupListModule };