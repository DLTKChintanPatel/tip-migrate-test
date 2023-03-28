import { Ng2StateDeclaration } from "@uirouter/angular";
import { SpecificCalibrationListComponent } from "./specificCalibrationList.component";

export const specificCalibrationListState: Ng2StateDeclaration = {
    name: 'app.specificcalibration.specificcalibrationlist',
    url: '/specificcalibrationlist',
    component: SpecificCalibrationListComponent,
}