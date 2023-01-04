import {Ng2StateDeclaration} from "@uirouter/angular";
import {GtPMSchedule} from './gtPMSchedule.component';

export const gtPMScheduleState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.gtpmschedule",
  url: "/gtpmschedule",
  component: GtPMSchedule
};