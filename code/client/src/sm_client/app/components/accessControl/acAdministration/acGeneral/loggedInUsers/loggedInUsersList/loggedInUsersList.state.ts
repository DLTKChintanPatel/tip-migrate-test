import { Ng2StateDeclaration } from "@uirouter/angular";
import { LoggedInUsersList } from "./loggedInUsersList.component";

export const loggedInUsersListState : Ng2StateDeclaration = {
    name : "app.accesscontrol.loggedinusers.loggedinuserslist",
    url : "/loggedinuserslist",
    component : LoggedInUsersList
}