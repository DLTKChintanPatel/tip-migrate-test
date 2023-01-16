import { Ng2StateDeclaration } from "@uirouter/angular";
import { RiWarningSchedule } from "./riWarningSchedule.component";

export const riWarningScheduleState : Ng2StateDeclaration = {
    name: 'app.riwarning.riwarningschedule',
    url: '/riwarningschedule',
    component: RiWarningSchedule,
}