import {Ng2StateDeclaration} from "@uirouter/angular";
import {DepartmentQuery} from "./departmentQuery.component";

export const departmentQueryState: Ng2StateDeclaration = {
    name: "app.codemaintenance.department.departmentquery",
    url: "/departmentquery",
    component: DepartmentQuery
};