import {Ng2StateDeclaration} from "@uirouter/angular";
import { ApqType } from './apqType.component';

export const apqTypeState: Ng2StateDeclaration = { 
  name: "app.apqtype",
  url: "/apqtype",
  component: ApqType,
  abstract: true
};