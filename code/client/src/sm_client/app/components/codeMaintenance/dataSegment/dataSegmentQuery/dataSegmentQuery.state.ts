import {Ng2StateDeclaration} from "@uirouter/angular";
import {DataSegmentQuery} from './dataSegmentQuery.component';

export const dataSegmentQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.datasegment.datasegmentquery",
  url: "/datasegmentquery",
  component: DataSegmentQuery
};