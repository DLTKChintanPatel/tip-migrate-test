import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProcedureCode} from './procedureCode.component';

export const procedureCodeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.procedurecode",
  url: "/procedurecode",
  component: ProcedureCode,
  abstract: true
};