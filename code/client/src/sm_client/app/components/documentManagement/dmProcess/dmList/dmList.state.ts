import { Ng2StateDeclaration } from "@uirouter/angular";
import { DmList } from "./dmList.component";

export const dmListState: Ng2StateDeclaration = {
    name: "app.documentmanagement.dmprocess.dmlist",
    url: "/dmlist",
    component: DmList,
    params:   { "data": null, "dmsn": null }
};