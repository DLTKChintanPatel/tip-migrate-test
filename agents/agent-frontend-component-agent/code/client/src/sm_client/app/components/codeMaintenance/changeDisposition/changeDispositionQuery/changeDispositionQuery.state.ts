import {Ng2StateDeclaration} from "@uirouter/angular";
import {ChangeDispositionQuery} from './changeDispositionQuery.component';

export const changeDispositionQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.changedisposition.changedispositionquery",
  url: "/changedispositionquery",
  component: ChangeDispositionQuery
};