import { Ng2StateDeclaration } from "@uirouter/angular";
import { SpecificCalibrationList } from "./SpecificCalibrationList.component";

export const SpecificCalibrationListState : Ng2StateDeclaration = {
    name: 'app.specificcalibration.specificcalibrationlist',
    url: '/specificcalibrationlist',
    component: SpecificCalibrationList,
}