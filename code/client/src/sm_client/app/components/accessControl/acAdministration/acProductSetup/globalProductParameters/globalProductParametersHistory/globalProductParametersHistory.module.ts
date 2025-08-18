import {NgModule} from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import {UIRouterModule} from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import {globalProductParametersHistoryState} from './globalProductParametersHistory.state';
import {GlobalProductParametersHistoryComponent} from './globalProductParametersHistory.component';
import {GridModule} from "../../../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule,
    ],
    declarations: [GlobalProductParametersHistoryComponent]
})
class GlobalProductParametersHistoryModule {
}

export {GlobalProductParametersHistoryModule};
