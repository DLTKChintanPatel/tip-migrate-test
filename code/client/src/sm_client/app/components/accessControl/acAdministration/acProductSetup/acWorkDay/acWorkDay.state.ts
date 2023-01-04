import {Ng2StateDeclaration} from "@uirouter/angular";
import {AcWorkDay} from './acWorkDay.component';

export const acWorkDayState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.acworkday",
  url: "/acworkday",
  component: AcWorkDay,
  abstract: true
};