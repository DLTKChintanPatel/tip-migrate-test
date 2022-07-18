import {Ng2StateDeclaration} from "@uirouter/angular";
import {DispositionCodeList} from './dispositionCodeList.component';

export const dispositionCodeListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.dispositioncode.dispositioncodelist",
  url: "/dispositioncodelist",
  component: DispositionCodeList
};