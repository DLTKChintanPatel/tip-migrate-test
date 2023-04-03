import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {UIRouterModule} from "@uirouter/angular";
import TcManageIndentureComponent from "./tcManageIndenture.component";
import {tcManageIndentureState} from "./tcManageIndenture.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                tcManageIndentureState
            ]
        }),
    ],

    declarations: [ TcManageIndentureComponent ],
    entryComponents: []
})

class TcManageIndentureModule{ }
export { TcManageIndentureModule }