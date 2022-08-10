import {Ng2StateDeclaration} from "@uirouter/angular";
import {GtCalibrationSchedule} from './gtCalibrationSchedule.component';

export const gtCalibrationScheduleState: Ng2StateDeclaration = {
  name: "app.codemaintenance.gtcalibrationschedule",
  url: "/gtcalibrationschedule",
  component: GtCalibrationSchedule
};
