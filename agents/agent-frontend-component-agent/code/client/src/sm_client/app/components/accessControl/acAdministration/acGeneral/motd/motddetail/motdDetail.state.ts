import { Ng2StateDeclaration } from "@uirouter/angular";
import { MotdDetail } from "./motdDetail.component";

export const motdDetailState : Ng2StateDeclaration = {
    name: 'app.motd.motddetail',
    url: '/motddetail',
    component: MotdDetail,
}