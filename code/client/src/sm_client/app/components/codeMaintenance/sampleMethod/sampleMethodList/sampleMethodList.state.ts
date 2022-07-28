import {Ng2StateDeclaration} from "@uirouter/angular";
import {SampleMethodList} from './sampleMethodList.component';

export const sampleMethodListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.samplemethod.samplemethodlist",
  url: "/samplemethodlist",
  component: SampleMethodList
};