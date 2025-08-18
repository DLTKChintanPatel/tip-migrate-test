import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
import {CommonModule} from "@angular/common";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {WorkShiftState} from "./workShift.state";
import {WorkShift} from "./workShift.component";
import {WorkShiftQueryModule} from "./workShiftQuery/workShiftQuery.module";
import {WorkShiftListModule} from "./workShiftList/workShiftList.module";
import {WorkShiftFormViewModule} from "./workShiftFormView/workShiftFormView.module";

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        WorkShiftQueryModule,WorkShiftListModule,
		WorkShiftFormViewModule
    ],
    declarations: [WorkShift],
    
})

class  WorkShiftModule { }

export {  WorkShiftModule };