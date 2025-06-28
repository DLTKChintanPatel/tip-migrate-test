import { Ng2StateDeclaration } from "@uirouter/angular";
import { ChTypeCommentsComponent } from "./chTypeComments.component";

export const chTypeCommentsState: Ng2StateDeclaration = {
    name: 'app.chtype.chtypecomments',
    url: '/chtypecomments',
    component: ChTypeCommentsComponent
}