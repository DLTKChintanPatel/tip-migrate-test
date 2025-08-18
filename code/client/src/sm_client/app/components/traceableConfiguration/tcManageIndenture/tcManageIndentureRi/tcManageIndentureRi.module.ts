import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import {TcManageIndentureRiComponent} from "./tcManageIndentureRi.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {tcManageIndentureRiState} from "./tcManageIndentureRi.state";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GridModule,],

    declarations: [ TcManageIndentureRiComponent ],
    
})

class TcManageIndentureRiModule{ }
export { TcManageIndentureRiModule }