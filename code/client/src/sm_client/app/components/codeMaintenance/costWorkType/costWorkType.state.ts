import {Ng2StateDeclaration} from "@uirouter/angular";
import {CostWorkType} from './costWorkType.component';

export const costWorkTypeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.costworktype",
  url: "/costworktype",
  component: CostWorkType,
  abstract: true
};