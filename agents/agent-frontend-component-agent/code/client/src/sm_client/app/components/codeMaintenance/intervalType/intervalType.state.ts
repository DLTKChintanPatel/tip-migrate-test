import {Ng2StateDeclaration} from "@uirouter/angular";
import {IntervalType} from './intervalType.component';

export const intervalTypeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.intervaltype",
  url: "/intervaltype",
  component: IntervalType,
  abstract: true
};