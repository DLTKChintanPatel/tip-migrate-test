import {Ng2StateDeclaration} from "@uirouter/angular";
import {FindingCodeList} from './findingCodeList.component';

export const findingCodeListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.findingcode.findingcodelist",
  url: "/findingcodelist",
  component: FindingCodeList
};
