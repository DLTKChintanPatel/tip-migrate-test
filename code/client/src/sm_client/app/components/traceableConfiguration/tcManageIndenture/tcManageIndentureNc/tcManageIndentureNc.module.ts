import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {UIRouterModule} from "@uirouter/angular";
import {TcManageIndentureNcComponent} from "./tcManageIndentureNc.component";
import {tcManageIndentureNcState} from "./tcManageIndentureNc.state";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                tcManageIndentureNcState
            ]
        }),
        GridModule,
    ],

    declarations: [ TcManageIndentureNcComponent ],
    entryComponents: []
})

class TcManageIndentureNcModule{ }
export { TcManageIndentureNcModule }