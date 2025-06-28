import { Ng2StateDeclaration } from "@uirouter/angular";
import { MotdList } from "./motdList.component";

export const motdListState : Ng2StateDeclaration = {
    name: 'app.motd.motdlist',
    url: '/motdlist',
    component: MotdList,
    params: {
        "accessType": null,
    }
}