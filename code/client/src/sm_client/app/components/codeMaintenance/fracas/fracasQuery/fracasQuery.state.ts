import {Ng2StateDeclaration} from "@uirouter/angular";
import {FracasQuery} from "./fracasQuery.component";

export const fracasQueryState: Ng2StateDeclaration = {
    name: "app.codemaintenance.fracas.fracasquery",
    url: "/fracasquery",
    component: FracasQuery
};
