import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {letterListState} from './letterList.state';
import {LetterList} from './letterList.component';
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GridModule,],
    declarations: [LetterList]
})
class LetterListModule {
}

export {LetterListModule};
