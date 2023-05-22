import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { LoggedInUsersListComponent } from "./loggedInUsersList.component";
import { loggedInUsersListState } from "./loggedInUsersList.state";
import { CommonModule } from "@angular/common";

@NgModule({
    imports: [
        GenericCodeMaintenanceListModule ,
        FormsModule,
        CommonModule,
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