import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {UIRouterModule} from "@uirouter/angular";
import {tcManageIndentureDmState} from "./tcManageIndentureDm.state";
import {TcManageIndentureDmComponent} from "./tcManageIndentureDm.component";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                tcManageIndentureDmState
            ]
        }),
        GridModule,
    ],

    declarations: [ TcManageIndentureDmComponent ],
    entryComponents: []
})

class TcManageIndentureDmModule{ }
export { TcManageIndentureDmModule }