import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// // MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {letterListState} from [state file];
import {LetterList} from './letterList.component';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,

        GridModule],
    declarations: [LetterList],})
class LetterListModule {
}

export {LetterListModule};
