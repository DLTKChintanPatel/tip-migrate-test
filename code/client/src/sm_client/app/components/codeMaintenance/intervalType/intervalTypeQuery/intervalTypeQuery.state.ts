import {Ng2StateDeclaration} from "@uirouter/angular";
import {IntervalTypeQuery} from './intervalTypeQuery.component';

export const intervalTypeQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.intervaltype.intervaltypequery",
  url: "/intervaltypequery",
  component: IntervalTypeQuery
};