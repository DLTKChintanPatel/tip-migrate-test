import { Ng2StateDeclaration } from "@uirouter/angular";
import { ScheduleComponent } from "./schedule.component";

export const scheduleState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitautosampling.schedule',
    url: '/schedule',
    component: ScheduleComponent,
}

