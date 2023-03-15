import { Ng2StateDeclaration } from "@uirouter/angular";
import { ScheduleComponent } from "./schedule.component";

export const scheduleState : Ng2StateDeclaration = {
    name: 'app.configurationinterface.schedule',
    url: '/schedule',
    component: ScheduleComponent,
    params:   {
        "listData":        null,
        "agentData":       null,
        "currentBuRecord": null
    },
}

