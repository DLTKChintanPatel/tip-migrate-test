import {Ng2StateDeclaration} from "@uirouter/angular";
import {NcWorkOrderSpecificRouter} from './ncWorkOrderSpecificRouter.component';

export const ncWorkOrderSpecificRouterState: Ng2StateDeclaration = { 
  name: "app.ncreports.ncworkorderspecificrouter",
  url: "/ncworkorderspecificrouter",
  component: NcWorkOrderSpecificRouter,
};