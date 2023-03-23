import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { UIRouter } from "@uirouter/core";
import { DxCheckBoxModule } from "devextreme-angular";
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { LoggedInUsersListComponent } from "./loggedInUsersList.component";
import { loggedInUsersListState } from "./loggedInUsersList.state";

@NgModule({
    imports: [
        GenericCodeMaintenanceListModule ,
        FormsModule,
        DxCheckBoxModule,
        UIRouterModule.forChild({
            states:[
                loggedInUsersListState
            ]
        })
      ],
      declarations:[LoggedInUsersListComponent]
    
})

class LoggedInUsersListModule { }
export{ LoggedInUsersListModule }