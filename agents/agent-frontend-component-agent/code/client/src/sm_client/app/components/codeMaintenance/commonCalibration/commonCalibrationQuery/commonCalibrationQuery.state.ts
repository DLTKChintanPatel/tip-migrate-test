import { Ng2StateDeclaration } from "@uirouter/angular";
import { CommonCalibrationQueryComponent } from "./commonCalibrationQuery.component";

export const commonCalibrationQueryState: Ng2StateDeclaration = { 
  name: "app.commoncalibration.commoncalibrationquery",
  url: "/commoncalibrationquery",
  component: CommonCalibrationQueryComponent
};