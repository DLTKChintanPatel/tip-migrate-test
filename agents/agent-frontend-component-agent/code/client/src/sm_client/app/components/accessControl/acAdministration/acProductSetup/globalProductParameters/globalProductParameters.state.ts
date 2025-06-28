import {Ng2StateDeclaration} from "@uirouter/angular";
import {
    GlobalProductParametersCommentComponent
} from "./globalProductParametersComment/globalProductParametersComment.component";
import {GlobalProductParametersComponent} from "./globalProductParameters.component";

export const globalProductParametersState: Ng2StateDeclaration = {
    name: "app.accesscontrol.globalproductparameters",
    url: "/globalproductparameters",
    component: GlobalProductParametersComponent,
    abstract: true
};