import {Ng2StateDeclaration} from "@uirouter/angular";
import {DataSegment} from './dataSegment.component';

export const dataSegmentState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.datasegment",
  url: "/datasegment",
  component: DataSegment,
  abstract: true
};