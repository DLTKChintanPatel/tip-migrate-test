import { Ng2StateDeclaration } from "@uirouter/angular";
import { ScheduleComponent } from "./schedule.component";

export const scheduleState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration.emailintegrationescalation.schedule',
    url: '/schedule',
    component: ScheduleComponent,
}

