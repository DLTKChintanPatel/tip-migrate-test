import { Ng2StateDeclaration } from "@uirouter/angular";
import { FmeTaskPlanComponent } from "./fmeTaskPlan.component";

export const fmeTaskPlanState: Ng2StateDeclaration = {
    name: 'app.failuremodeeffects.fmetaskplan',
    url: '/fmetaskplan',
    component: FmeTaskPlanComponent
}