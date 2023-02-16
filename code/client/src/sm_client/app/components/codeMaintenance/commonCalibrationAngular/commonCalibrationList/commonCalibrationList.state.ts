import { Ng2StateDeclaration } from "@uirouter/angular";
import { CommonCalibrationListComponent } from "./commonCalibrationList.component";

export const commonCalibrationListState: Ng2StateDeclaration = {
  name: "app.commoncalibration.commoncalibrationlist",
  url: "/commoncalibrationlist",
  component: CommonCalibrationListComponent
};