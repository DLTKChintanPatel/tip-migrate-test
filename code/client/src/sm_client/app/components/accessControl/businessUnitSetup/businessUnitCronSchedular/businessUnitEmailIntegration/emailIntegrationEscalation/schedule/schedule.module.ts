


import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LoginIdFindFormModule } from "../../../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { ScheduleComponent } from "./schedule.component";
import { scheduleState } from "./schedule.state";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        LoginIdFindFormModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                scheduleState
            ]
        }),
    ],
    declarations: [ ScheduleComponent ]
})

export class ScheduleModule {};