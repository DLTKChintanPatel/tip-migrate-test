import { Ng2StateDeclaration } from "@uirouter/angular";
import { GtMasterCalibrationComponent } from "./gtMasterCalibration.component";

export const gtMasterCalibrationState: Ng2StateDeclaration = {
    name: 'app.gtmaster.gtmastercalibration',
    url: '/gtmastercalibration',
    component: GtMasterCalibrationComponent
}