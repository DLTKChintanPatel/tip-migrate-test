import {NgModule} from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import {CommonModule} from "@angular/common";
// MIGRATION: UI-Router import disabled during Angular Router migration
// // MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {WorkShiftState} from [state file];
import {WorkShift} from "./workShift.component";
import {WorkShiftQueryModule} from "./workShiftQuery/workShiftQuery.module";
import {WorkShiftListModule} from "./workShiftList/workShiftList.module";
import {WorkShiftFormViewModule} from './workShiftFormView/workShiftFormView.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,

        WorkShiftQueryModule,WorkShiftListModule,
		WorkShiftFormViewModule
    ],
    declarations: [WorkShift],
    
})

class  WorkShiftModule { }

export {  WorkShiftModule };