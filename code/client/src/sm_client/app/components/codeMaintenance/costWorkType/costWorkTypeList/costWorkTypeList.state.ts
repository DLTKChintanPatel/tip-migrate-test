import {Ng2StateDeclaration} from "@uirouter/angular";
import {CostWorkTypeList} from './costWorkTypeList.component';

export const costWorkTypeListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.costworktype.costworktypelist",
  url: "/costworktypelist",
  component: CostWorkTypeList
};