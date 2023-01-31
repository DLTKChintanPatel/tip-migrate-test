import { Ng2StateDeclaration } from "@uirouter/angular";
import { DmTypeList } from "./dmTypeList.component";

export const dmTypeListState: Ng2StateDeclaration = { 
    name: "app.dmtype.dmtypelist",
    url: "/dmtypelist",
    component: DmTypeList,
    params: {
        accessType : null,  
    },
};