import {Ng2StateDeclaration} from "@uirouter/angular";
import {SampleMethod} from './sampleMethod.component';

export const sampleMethodState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.samplemethod",
  url: "/samplemethod",
  component: SampleMethod,
  abstract: true
};