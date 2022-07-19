import {Ng2StateDeclaration} from "@uirouter/angular";
import {SampleAdjust} from './sampleAdjust.component';

export const sampleAdjustState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.sampleadjust",
  url: "/sampleadjust",
  component: SampleAdjust,
  abstract: true
};