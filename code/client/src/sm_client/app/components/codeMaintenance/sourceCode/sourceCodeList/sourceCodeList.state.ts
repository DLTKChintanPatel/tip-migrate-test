import {Ng2StateDeclaration} from "@uirouter/angular";
import {SourceCodeList} from './sourceCodeList.component';

export const sourceCodeListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.sourcecode.sourcecodelist",
  url: "/sourcecodelist",
  component: SourceCodeList
};