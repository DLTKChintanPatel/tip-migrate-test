import { Ng2StateDeclaration } from "@uirouter/angular";
import { GtMasterTestStationComponent } from "./gtMasterTestStation.component";

export const gtMasterTestStationState: Ng2StateDeclaration = {
    name: 'app.gtmaster.gtmasterteststation',
    url: '/gtmasterteststation',
    component: GtMasterTestStationComponent
}