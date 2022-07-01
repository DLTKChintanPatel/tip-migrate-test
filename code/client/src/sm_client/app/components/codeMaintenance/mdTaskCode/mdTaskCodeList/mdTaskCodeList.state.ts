import {Ng2StateDeclaration} from "@uirouter/angular";
import {MdTaskCodeList} from './mdTaskCodeList.component';

export const mdTaskCodeListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.mdtaskcode.mdtaskcodelist",
  url: "/mdtaskcodelist",
  component: MdTaskCodeList
};