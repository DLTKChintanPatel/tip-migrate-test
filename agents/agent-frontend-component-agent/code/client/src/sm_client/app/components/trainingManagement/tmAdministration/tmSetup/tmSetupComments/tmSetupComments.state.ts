import { Ng2StateDeclaration } from "@uirouter/angular";
import { TmSetupComments } from "./tmSetupComments.component";

export const tmSetupCommentsState : Ng2StateDeclaration = {
    name: 'app.trainingmanagement.tmsetup.tmsetupcomments',
    url: '/tmsetupcomments',
    component: TmSetupComments,
}