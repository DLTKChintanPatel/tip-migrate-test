import {Ng2StateDeclaration} from "@uirouter/angular";
import { CorrectiveActionCodeList } from './correctiveActionCodeList.component';
 
export const correctiveActionCodeListState: Ng2StateDeclaration = {
  name: "app.codemaintenance.correctiveactioncode.correctiveactioncodelist",
  url: "/correctiveactioncodelist",
  component: CorrectiveActionCodeList
};