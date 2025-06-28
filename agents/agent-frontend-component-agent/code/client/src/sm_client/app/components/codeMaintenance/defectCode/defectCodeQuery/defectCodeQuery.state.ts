import {Ng2StateDeclaration} from "@uirouter/angular";
import {DefectCodeQuery} from './defectCodeQuery.component';

export const defectCodeQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.defectcode.defectcodequery",
  url: "/defectcodequery",
  component: DefectCodeQuery
};