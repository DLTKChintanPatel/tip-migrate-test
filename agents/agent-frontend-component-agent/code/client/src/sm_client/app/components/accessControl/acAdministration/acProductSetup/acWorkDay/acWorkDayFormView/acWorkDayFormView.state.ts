import {Ng2StateDeclaration} from "@uirouter/angular";
import {AcWorkDayFormView} from './acWorkDayFormView.component';

export const acWorkDayFormViewState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.acworkday.acworkdayformview",
  url: "/acworkdayformview",
  component: AcWorkDayFormView
};