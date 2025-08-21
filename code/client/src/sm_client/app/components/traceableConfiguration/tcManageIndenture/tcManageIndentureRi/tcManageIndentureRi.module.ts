import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import {TcManageIndentureRiComponent} from "./tcManageIndentureRi.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {tcManageIndentureRiState} from [state file];
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GridModule],

    declarations: [ TcManageIndentureRiComponent ],})

class TcManageIndentureRiModule{ }
export { TcManageIndentureRiModule }