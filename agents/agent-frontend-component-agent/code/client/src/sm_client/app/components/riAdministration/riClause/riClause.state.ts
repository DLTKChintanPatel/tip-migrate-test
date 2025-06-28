import {Ng2StateDeclaration} from "@uirouter/angular";
import {RiClause} from './riClause.component';

export const riClauseState: Ng2StateDeclaration = { 
  name: "app.riclause",
  url: "/riclause",
  component: RiClause,
  abstract: true
};