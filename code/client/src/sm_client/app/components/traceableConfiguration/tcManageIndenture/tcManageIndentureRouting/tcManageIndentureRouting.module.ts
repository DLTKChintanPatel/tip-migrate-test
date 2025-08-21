import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router import disabled during Angular Router migration
// // MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {tcManageIndentureRoutingState} from [state file];
import {TcManageIndentureRoutingComponent} from "./tcManageIndentureRouting.component";
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GridModule],

    declarations: [ TcManageIndentureRoutingComponent ],})

class TcManageIndentureRoutingModule { }
export { TcManageIndentureRoutingModule }