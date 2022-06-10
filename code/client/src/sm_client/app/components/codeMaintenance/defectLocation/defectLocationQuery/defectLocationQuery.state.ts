import {Ng2StateDeclaration} from "@uirouter/angular";
import {DefectLocationQuery} from './defectLocationQuery.component';

export const defectLocationQueryState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.codemaintenance.defectlocation.defectlocationquery",
  url: "/defectlocationquery",
  component: DefectLocationQuery
};