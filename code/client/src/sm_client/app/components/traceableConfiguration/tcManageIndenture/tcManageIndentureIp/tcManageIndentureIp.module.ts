import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {tcManageIndentureIpState} from "./tcManageIndentureIp.state";
import {TcManageIndentureIpComponent} from "./tcManageIndentureIp.component";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GridModule,],

    declarations: [ TcManageIndentureIpComponent ],
    
})

class TcManageIndentureIpModule{ }
export { TcManageIndentureIpModule }