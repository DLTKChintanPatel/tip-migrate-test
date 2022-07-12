import {Ng2StateDeclaration} from "@uirouter/angular";
import {RiClauseList} from './riClauseList.component';

export const riClauseListState: Ng2StateDeclaration = { 
  name: "app.riclause.riclauselist",
  url: "/riclauselist",
  component: RiClauseList
};