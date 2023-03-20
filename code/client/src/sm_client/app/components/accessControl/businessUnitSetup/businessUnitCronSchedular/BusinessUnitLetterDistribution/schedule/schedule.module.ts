


import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { ScheduleComponent } from "./schedule.component";
import { scheduleState } from "./schedule.state";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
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