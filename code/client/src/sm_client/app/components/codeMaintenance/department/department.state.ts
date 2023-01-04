import {Ng2StateDeclaration} from "@uirouter/angular";
import {Department} from "./department.component";

export const departmentState: Ng2StateDeclaration = {
    name: "app.codemaintenance.department",
    url: "/department",
    component: Department,
    abstract: true
};