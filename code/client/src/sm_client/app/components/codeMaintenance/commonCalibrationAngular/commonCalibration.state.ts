import { Ng2StateDeclaration } from "@uirouter/angular";
import { CommonCalibrationComponent } from "./commonCalibration.component";

export const commonCalibrationState: Ng2StateDeclaration = { 
  name: "app.commoncalibration",
  url: "/commoncalibration",
  component: CommonCalibrationComponent,
  abstract: true
};