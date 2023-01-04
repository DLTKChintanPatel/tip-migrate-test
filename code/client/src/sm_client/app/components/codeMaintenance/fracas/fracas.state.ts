import {Ng2StateDeclaration} from "@uirouter/angular";
import {Fracas} from "./fracas.component";

export const fracasState: Ng2StateDeclaration = {
    name: "app.codemaintenance.fracas",
    url: "/fracas",
    component: Fracas,
    abstract: true
};
