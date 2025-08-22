import { NgModule } from "@angular/core";
// MIGRATION: UI-Router import disabled during Angular Router migration
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {revisionHistoryState} from "./revisionHistory.state";
// MIGRATION: UI-Router state disabled during Angular Router migration
import { RouterModule } from "@angular/router";
import {RevisionHistory} from './revisionHistory.component';
import {GridModule} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule,
        RevisionHistory
    ],
})
class RevisionHistoryModule {
}

export {RevisionHistoryModule};
