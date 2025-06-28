import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProcedureCodeQuery} from './procedureCodeQuery.component';

export const procedureCodeQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.procedurecode.procedurecodequery",
  url: "/procedurecodequery",
  component: ProcedureCodeQuery
};