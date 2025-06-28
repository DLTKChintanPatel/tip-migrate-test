import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {revisionHistoryState} from './revisionHistory.state';
import {RevisionHistory} from './revisionHistory.component';
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        UIRouterModule.forChild({
            states: [
                revisionHistoryState
            ]
        }),
        GridModule,
    ],
    declarations: [RevisionHistory]
})
class RevisionHistoryModule {
}

export {RevisionHistoryModule};
