import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { IpSkipLotList } from "./ipSkipLotList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { ipSkipLotListState } from ...;

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [IpSkipLotList]
})

class IpSkipLotListModule { }

export { IpSkipLotListModule };