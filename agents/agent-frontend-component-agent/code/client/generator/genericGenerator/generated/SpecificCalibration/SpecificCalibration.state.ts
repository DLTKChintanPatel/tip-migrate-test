import { Ng2StateDeclaration } from "@uirouter/angular";
import { SpecificCalibration } from "./SpecificCalibration.component";

export const SpecificCalibrationState : Ng2StateDeclaration = {
    /** Modify @name and @url to state and URL required. Present in controller (parent level) or app.controller.js */
    name: 'app.specificcalibration',
    url: '/specificcalibration',
    component: SpecificCalibration,
    /** remove abstract: true if single page module. */
    abstract: true
}