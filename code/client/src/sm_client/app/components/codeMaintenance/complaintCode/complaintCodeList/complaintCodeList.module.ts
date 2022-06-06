import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { complaintCodeListState } from './complaintCodeList.state';
import { ComplaintCodeList } from './complaintCodeList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        GridModule,
        UIRouterModule.forChild({
            states: [
                complaintCodeListState
            ]
        }),
    ],
    declarations: [ComplaintCodeList]
})
class ComplaintCodeListModule { }

export { ComplaintCodeListModule };
