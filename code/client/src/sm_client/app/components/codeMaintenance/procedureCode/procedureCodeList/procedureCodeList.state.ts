import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProcedureCodeList} from './procedureCodeList.component';

export const procedureCodeListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.procedurecode.procedurecodelist",
  url: "/procedurecodelist",
  component: ProcedureCodeList
};