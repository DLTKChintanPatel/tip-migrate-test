import { Ng2StateDeclaration } from "@uirouter/angular";
import { GtTypeList } from "./gtTypeList.component";

export const gtTypeListState: Ng2StateDeclaration = { 
    name: "app.gttype.gttypelist",
    url: "/gttypelist",
    component: GtTypeList,
    params: {
        accessType : null,  
    },
};