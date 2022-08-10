import { Ng2StateDeclaration } from "@uirouter/angular";
import { ChLetterTypeList } from "./chLetterTypeList.component";

export const chLetterTypeListState : Ng2StateDeclaration = {
    name: 'app.chlettertype.chlettertypelist',
    url: '/chlettertypelist',
    component: ChLetterTypeList,
}