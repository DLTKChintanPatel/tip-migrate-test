import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { defectCodeListState } from './defectCodeList.state';
import { DefectCodeList } from './defectCodeList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        GridModule,
        UIRouterModule.forChild({
            states: [
                defectCodeListState
            ]
        }),
        DefectCodeList,
    ]
})
class DefectCodeListModule { }

export { DefectCodeListModule };
