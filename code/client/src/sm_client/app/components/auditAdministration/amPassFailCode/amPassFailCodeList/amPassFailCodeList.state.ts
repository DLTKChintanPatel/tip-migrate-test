import {Ng2StateDeclaration} from "@uirouter/angular";
import {AmPassFailCodeList} from './amPassFailCodeList.component';

export const amPassFailCodeListState: Ng2StateDeclaration = { 
  name: "app.ampassfailcode.ampassfailcodelist",
  url: "/ampassfailcodelist",
  component: AmPassFailCodeList
};