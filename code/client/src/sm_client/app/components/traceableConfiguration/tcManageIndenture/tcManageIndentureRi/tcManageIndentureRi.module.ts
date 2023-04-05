import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {UIRouterModule} from "@uirouter/angular";
import {TcManageIndentureRiComponent} from "./tcManageIndentureRi.component";
import {tcManageIndentureRiState} from "./tcManageIndentureRi.state";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                tcManageIndentureRiState
            ]
        }),
        GridModule,
    ],

    declarations: [ TcManageIndentureRiComponent ],
    entryComponents: []
})

class TcManageIndentureRiModule{ }
export { TcManageIndentureRiModule }