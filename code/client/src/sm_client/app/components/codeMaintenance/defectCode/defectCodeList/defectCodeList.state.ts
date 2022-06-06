import {Ng2StateDeclaration} from "@uirouter/angular";
import {DefectCodeList} from './defectCodeList.component';

export const defectCodeListState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.codemaintenance.defectcode.defectcodelist",
  url: "/defectcodelist",
  component: DefectCodeList
};