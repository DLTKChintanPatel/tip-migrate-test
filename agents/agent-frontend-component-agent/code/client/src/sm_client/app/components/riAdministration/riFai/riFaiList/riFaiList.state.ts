import { Ng2StateDeclaration } from "@uirouter/angular";
import { RiFaiList } from "./riFaiList.component";

export const riFaiListState: Ng2StateDeclaration = {
    name: "app.rifai.rifailist",
    url: "/rifailist",
    component: RiFaiList,
};