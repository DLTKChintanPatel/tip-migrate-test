import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {globalProductParametersHistoryState} from './globalProductParametersHistory.state';
import {GlobalProductParametersHistoryComponent} from './globalProductParametersHistory.component';
import {GridModule} from "../../../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        UIRouterModule.forChild({
            states: [
                globalProductParametersHistoryState
            ]
        }),
        GridModule,
    ],
    declarations: [GlobalProductParametersHistoryComponent]
})
class GlobalProductParametersHistoryModule {
}

export {GlobalProductParametersHistoryModule};
