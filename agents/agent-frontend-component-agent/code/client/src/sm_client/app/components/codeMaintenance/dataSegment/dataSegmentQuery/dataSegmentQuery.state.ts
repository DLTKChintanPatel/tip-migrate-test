import { Ng2StateDeclaration } from "@uirouter/angular";
import { DataSegmentQuery } from './dataSegmentQuery.component';

export const dataSegmentQueryState: Ng2StateDeclaration = {
    name: "app.datasegment.datasegmentquery",
    url: "/datasegmentquery",
    component: DataSegmentQuery
};