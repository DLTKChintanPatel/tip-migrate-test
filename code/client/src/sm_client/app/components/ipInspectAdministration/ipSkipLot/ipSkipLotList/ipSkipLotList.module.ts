import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { IpSkipLotList } from "./ipSkipLotList.component";
import { ipSkipLotListState } from "./ipSkipLotList.state";

@NgModule({
    imports: [
        GridModule,
        UIRouterModule.forChild({
            states: [
                ipSkipLotListState
            ]
        }),
    ],
    declarations: [IpSkipLotList]
})

class IpSkipLotListModule { }

export { IpSkipLotListModule };