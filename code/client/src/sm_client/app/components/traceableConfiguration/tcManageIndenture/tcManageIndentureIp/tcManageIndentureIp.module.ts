import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {UIRouterModule} from "@uirouter/angular";
import {tcManageIndentureIpState} from "./tcManageIndentureIp.state";
import {TcManageIndentureIpComponent} from "./tcManageIndentureIp.component";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                tcManageIndentureIpState
            ]
        }),
        GridModule,
    ],

    declarations: [ TcManageIndentureIpComponent ],
    entryComponents: []
})

class TcManageIndentureIpModule{ }
export { TcManageIndentureIpModule }