import { Ng2StateDeclaration } from "@uirouter/angular";
import { AmTypeCommentsComponent } from "./amTypeComments.component";

export const amTypeCommentsState: Ng2StateDeclaration = {
    name: 'app.amtype.amtypecomments',
    url: '/amtypecomments',
    component: AmTypeCommentsComponent
}