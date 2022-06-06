import {Ng2StateDeclaration} from "@uirouter/angular";
import {DefectCodeQuery} from './defectCodeQuery.component';

export const defectCodeQueryState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.codemaintenance.defectcode.defectcodequery",
  url: "/defectcodequery",
  component: DefectCodeQuery
};