import {Ng2StateDeclaration} from "@uirouter/angular";
import {DepartmentFormView} from "./departmentFormView.component";

export const departmentFormViewState: Ng2StateDeclaration = {
    name: "app.codemaintenance.department.departmentformview",
    url: "/departmentformview",
    component: DepartmentFormView
};