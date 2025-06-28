import { Ng2StateDeclaration } from "@uirouter/angular";
import { FmeTypeCommentsComponent } from "./fmeTypeComments.component";

export const fmeTypeCommentsState: Ng2StateDeclaration = {
    name: 'app.fmetype.fmetypecomments',
    url: '/fmetypecomments',
    component: FmeTypeCommentsComponent
}