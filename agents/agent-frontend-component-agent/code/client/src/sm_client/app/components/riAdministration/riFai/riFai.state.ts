import { Ng2StateDeclaration } from "@uirouter/angular";
import { RiFai } from "./riFai.component";

export const riFaiState: Ng2StateDeclaration = {
    name: "app.rifai",
    url: "/rifai",
    component: RiFai,
    abstract: true
};