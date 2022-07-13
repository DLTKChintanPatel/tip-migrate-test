import {Ng2StateDeclaration} from "@uirouter/angular";
import {CostWorkTypeQuery} from './costWorkTypeQuery.component';

export const costWorkTypeQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.costworktype.costworktypequery",
  url: "/costworktypequery",
  component: CostWorkTypeQuery
};