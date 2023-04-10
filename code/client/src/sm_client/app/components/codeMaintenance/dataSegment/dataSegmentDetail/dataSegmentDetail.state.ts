import { Ng2StateDeclaration } from "@uirouter/angular";
import { DataSegmentDetail } from './dataSegmentDetail.component';

export const dataSegmentDetailState: Ng2StateDeclaration = {
    name: "app.datasegment.datasegmentdetail",
    url: "/datasegmentdetail",
    params: {
        "redirectToState": null,
        "initNew":         null
    },
    component: DataSegmentDetail
};