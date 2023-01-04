import {Ng2StateDeclaration} from "@uirouter/angular";
import {StandardDispositionQuery} from './standardDispositionQuery.component';

export const standardDispositionQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.standarddisposition.standarddispositionquery",
  url: "/standarddispositionquery",
  component: StandardDispositionQuery
};