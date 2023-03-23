import { Ng2StateDeclaration } from "@uirouter/angular";
import { LoggedInUsersChart } from "./loggedInUsersChart.component";

export const loggedInUsersChartState : Ng2StateDeclaration = {
    name : "app.accesscontrol.loggedinusers.loggedinuserschart",
    url : "/loggedinuserschart",
    component : LoggedInUsersChart
};