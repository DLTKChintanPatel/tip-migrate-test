import {NgModule} from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import {CommonModule} from "@angular/common";
// MIGRATION: UI-Router import disabled during Angular Router migration
// // MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {programCodeState} from [state file];
import {ProgramCode} from "./programCode.component";
import {ProgramCodeQueryModule} from "./programCodeQuery/programCodeQuery.module";
import {ProgramCodeListModule} from "./programCodeList/programCodeList.module";
import {ProgramCodeFormViewModule} from './programCodeFormView/programCodeFormView.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,

        ProgramCodeQueryModule,ProgramCodeListModule,
        ProgramCodeFormViewModule
    ],
    declarations: [ProgramCode],
    
})

class ProgramCodeModule { }

export { ProgramCodeModule };