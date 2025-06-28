import {Ng2StateDeclaration} from "@uirouter/angular";
import {SampleAdjustList} from './sampleAdjustList.component';

export const sampleAdjustListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.sampleadjust.sampleadjustlist",
  url: "/sampleadjustlist",
  component: SampleAdjustList
};