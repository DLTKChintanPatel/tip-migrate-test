import { Ng2StateDeclaration } from "@uirouter/angular";
import { SnParamsList } from "./snParamsList.component";

export const snParamsListState: Ng2StateDeclaration = { 
    name: "app.snparams.snparamslist",
    url: "/snparamslist",
    component: SnParamsList,
    params: {
        accessType : null,  
    },
};