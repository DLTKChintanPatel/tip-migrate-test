import {Ng2StateDeclaration} from "@uirouter/angular";
import {DefectLocationList} from './defectLocationList.component';

export const defectLocationListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.defectlocation.defectlocationlist",
  url: "/defectlocationlist",
  component: DefectLocationList
};