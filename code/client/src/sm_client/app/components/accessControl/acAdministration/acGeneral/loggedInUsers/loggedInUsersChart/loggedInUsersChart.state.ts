import { Ng2StateDeclaration } from "@uirouter/angular";
import { LoggedInUsersChartComponent } from "./loggedInUsersChart.component";

export const loggedInUsersChartState : Ng2StateDeclaration = {
    name : "app.accesscontrol.loggedinusers.loggedinuserschart",
    url : "/loggedinuserschart",
    component : LoggedInUsersChartComponent
};