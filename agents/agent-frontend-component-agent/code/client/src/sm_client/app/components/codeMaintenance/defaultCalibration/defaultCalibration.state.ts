import {Ng2StateDeclaration} from "@uirouter/angular";
import { DefaultCalibration } from './defaultCalibration.component';

export const defaultCalibrationState: Ng2StateDeclaration = { 
  name: "app.defaultcalibration",
  url: "/defaultcalibration",
  component: DefaultCalibration,
  abstract: true
};