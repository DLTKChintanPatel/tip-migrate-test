import {Ng2StateDeclaration} from "@uirouter/angular";
import {FracasList} from "./fracasList.component";

export const fracasListState: Ng2StateDeclaration = {
    name: "app.codemaintenance.fracas.fracaslist",
    url: "/fracaslist",
    component: FracasList
};
