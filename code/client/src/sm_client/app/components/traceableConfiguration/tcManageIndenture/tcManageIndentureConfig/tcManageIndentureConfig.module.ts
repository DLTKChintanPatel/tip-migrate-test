import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {UIRouterModule} from "@uirouter/angular";
import {tcManageIndentureIpState} from "../tcManageIndentureIp/tcManageIndentureIp.state";
import TcManageIndentureComponent from "../tcManageIndenture.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                tcManageIndentureIpState
            ]
        }),
    ],

    declarations: [ TcManageIndentureComponent ],
    entryComponents: []
})

class TcManageIndentureIpModule{ }
export { TcManageIndentureIpModule }