import {Ng2StateDeclaration} from "@uirouter/angular";
import {DefectLocationQuery} from './defectLocationQuery.component';

export const defectLocationQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.defectlocation.defectlocationquery",
  url: "/defectlocationquery",
  component: DefectLocationQuery
};