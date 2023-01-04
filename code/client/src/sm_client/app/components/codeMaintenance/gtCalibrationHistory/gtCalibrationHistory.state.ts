import {Ng2StateDeclaration} from "@uirouter/angular";
import {GtCalibrationHistory} from './gtCalibrationHistory.component';

export const gtCalibrationHistoryState: Ng2StateDeclaration = {
  name: "app.codemaintenance.gtcalibrationhistory",
  url: "/gtcalibrationhistory",
  component: GtCalibrationHistory
};
