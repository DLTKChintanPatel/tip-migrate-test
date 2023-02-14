import { Ng2StateDeclaration } from "@uirouter/angular";
import { ChangeManagementComponent } from "./changeManagement.component";

export const changeManagementState: Ng2StateDeclaration = {
    name : "app.changemanagement",
    url: "/changemanagement",
    component: ChangeManagementComponent,
    abstract: true
};