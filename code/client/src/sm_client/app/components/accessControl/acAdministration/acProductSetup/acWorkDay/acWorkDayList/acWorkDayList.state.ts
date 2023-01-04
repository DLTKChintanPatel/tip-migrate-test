import {Ng2StateDeclaration} from "@uirouter/angular";
import {AcWorkDayList} from './acWorkDayList.component';

export const acWorkDayListState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.acworkday.acworkdaylist",
  url: "/acworkdaylist",
  component: AcWorkDayList
};