import { Ng2StateDeclaration } from "@uirouter/angular";
import { TmSetupList } from "./tmSetupList.component";

export const tmSetupListState : Ng2StateDeclaration = {
    name: 'app.trainingmanagement.tmsetup.tmsetuplist',
    url: '/tmsetup',
    component: TmSetupList,
    params: {
        accessType: null,
        module: null
    }
}