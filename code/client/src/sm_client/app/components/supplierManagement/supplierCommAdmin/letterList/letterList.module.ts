import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {letterListState} from './letterList.state';
import {LetterList} from './letterList.component';
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        UIRouterModule.forChild({
            states: [
                letterListState
            ]
        }),
        GridModule,
    ],
    declarations: [LetterList]
})
class LetterListModule {
}

export {LetterListModule};
