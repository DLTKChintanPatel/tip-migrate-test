import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {UIRouterModule} from "@uirouter/angular";
import {WorkShiftState} from "./workShift.state";
import {WorkShift} from "./workShift.component";
import {WorkShiftQueryModule} from "./workShiftQuery/workShiftQuery.module";
import {WorkShiftListModule} from "./workShiftList/workShiftList.module";
import {WorkShiftFormViewModule} from "./workShiftFormView/workShiftFormView.module";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                WorkShiftState
            ]
        }),
		WorkShiftQueryModule,
		WorkShiftListModule,
		WorkShiftFormViewModule
    ],
    declarations: [WorkShift],
    entryComponents: [],
})

class  WorkShiftModule { }

export {  WorkShiftModule };