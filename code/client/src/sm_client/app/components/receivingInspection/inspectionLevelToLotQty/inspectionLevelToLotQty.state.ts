import { Ng2StateDeclaration } from "@uirouter/angular";
import { InspectionLevelToLotQty } from "./inspectionLevelToLotQty.component";

export const inspectionLevelToLotQtyState : Ng2StateDeclaration = {
    /** Modify @name and @url to state and URL required. Present in controller (parent level) or app.controller.js */
    name: 'app.riinspectionleveltolotqty',
    url: '/riinspectionleveltolotqty',
    component: InspectionLevelToLotQty,
    /** remove abstract: true if single page module. */
    abstract: true
}