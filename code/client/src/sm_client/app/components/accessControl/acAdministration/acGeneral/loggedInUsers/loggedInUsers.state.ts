import { Ng2StateDeclaration } from "@uirouter/angular";
import { LoggedInUsers } from "./loggedInUsers.component";

export const LoggedInUsersState : Ng2StateDeclaration = {
    name : "app.accesscontrol.loggedinusers",
    url : "/loggedinusers",
    component : LoggedInUsers,
    abstract : true
}