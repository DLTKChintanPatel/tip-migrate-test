import {NgModule} from "@angular/core";
// MIGRATION: UI-Router import disabled during Angular Router migration
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {revisionHistoryState} from "./revisionHistory.state";
// MIGRATION: UI-Router state disabled during Angular Router migration
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router state disabled during Angular Router migration
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {revisionHistoryState} from "./revisionHistory.state";
import {RevisionHistory} from './revisionHistory.component';
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule,
    ],
    declarations: [RevisionHistory]
})
class RevisionHistoryModule {
}

export {RevisionHistoryModule};
