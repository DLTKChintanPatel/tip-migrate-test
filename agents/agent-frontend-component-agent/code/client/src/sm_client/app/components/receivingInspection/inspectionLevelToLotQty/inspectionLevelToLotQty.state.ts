import { Ng2StateDeclaration } from "@uirouter/angular";
import { InspectionLevelToLotQty } from "./inspectionLevelToLotQty.component";

export const inspectionLevelToLotQtyState : Ng2StateDeclaration = {
    name: 'app.riinspectionleveltolotqty',
    url: '/riinspectionleveltolotqty',
    component: InspectionLevelToLotQty,
    abstract: true
}