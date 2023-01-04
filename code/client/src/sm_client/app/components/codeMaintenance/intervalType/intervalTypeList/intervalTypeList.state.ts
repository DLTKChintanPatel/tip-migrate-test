import {Ng2StateDeclaration} from "@uirouter/angular";
import {IntervalTypeList} from './intervalTypeList.component';

export const intervalTypeListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.intervaltype.intervaltypelist",
  url: "/intervaltypelist",
  component: IntervalTypeList
};