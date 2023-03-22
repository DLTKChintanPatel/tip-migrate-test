import {Ng2StateDeclaration} from "@uirouter/angular";
import {DataSegmentList} from './dataSegmentList.component';

export const dataSegmentListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.datasegment.datasegmentlist",
  url: "/datasegmentlist",
  component: DataSegmentList
};