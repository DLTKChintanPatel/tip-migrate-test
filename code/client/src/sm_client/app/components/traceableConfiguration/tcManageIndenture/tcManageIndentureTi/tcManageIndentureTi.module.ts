import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {UIRouterModule} from "@uirouter/angular";
import {tcManageIndentureTiState} from "./tcManageIndentureTi.state";
import {TcManageIndentureTiComponent} from "./tcManageIndentureTi.component";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                tcManageIndentureTiState
            ]
        }),
        GridModule,
    ],

    declarations: [ TcManageIndentureTiComponent ],
    entryComponents: []
})

class TcManageIndentureTiModule{ }
export { TcManageIndentureTiModule }