import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {UIRouterModule} from "@uirouter/angular";
import {tcManageIndentureRoutingState} from "./tcManageIndentureRouting.state";
import {TcManageIndentureRoutingComponent} from "./tcManageIndentureRouting.component";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                tcManageIndentureRoutingState
            ]
        }),
        GridModule,
    ],

    declarations: [ TcManageIndentureRoutingComponent ],
    entryComponents: []
})

class TcManageIndentureRoutingModule { }
export { TcManageIndentureRoutingModule }