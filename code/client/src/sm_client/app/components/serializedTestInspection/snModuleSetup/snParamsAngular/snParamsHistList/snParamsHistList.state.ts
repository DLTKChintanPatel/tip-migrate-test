import { Ng2StateDeclaration } from "@uirouter/angular";
import { SnParamsHistList } from "./snParamsHistList.component";

export const snParamsHistListState: Ng2StateDeclaration = { 
    name: "app.snparams.snparamshistlist",
    url: "/snparamshistlist",
    component: SnParamsHistList,
    params: {
        accessType : null,  
    },
};