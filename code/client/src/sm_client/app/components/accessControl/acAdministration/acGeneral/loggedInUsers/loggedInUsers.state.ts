import { Ng2StateDeclaration } from "@uirouter/angular";
import { LoggedInUsersComponent } from "./loggedInUsers.component";

export const loggedInUsersState : Ng2StateDeclaration = { 
    name : "app.accesscontrol.loggedinusers",
    url : "/loggedinusers",
    component : LoggedInUsersComponent,
    abstract : true
}