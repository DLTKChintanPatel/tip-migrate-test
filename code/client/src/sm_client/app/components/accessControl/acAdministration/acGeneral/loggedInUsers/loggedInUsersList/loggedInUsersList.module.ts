import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { UIRouter } from "@uirouter/core";
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { LoggedInUsersList } from "./loggedInUsersList.component";
import { LoggedInUsersListState } from "./loggedInUsersList.state";

@NgModule({
    imports: [
        GenericCodeMaintenanceListModule ,
        UIRouterModule.forChild({
            states:[
                LoggedInUsersListState
            ]
        })
      ],
      declarations:[LoggedInUsersList]
    
})

class LoggedInUsersListModule { }
export{ LoggedInUsersListModule }