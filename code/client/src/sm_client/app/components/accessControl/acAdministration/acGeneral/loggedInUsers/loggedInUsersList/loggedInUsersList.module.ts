import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular";
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { LoggedInUsersListComponent } from "./loggedInUsersList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { loggedInUsersListState } from ...;
import { CommonModule } from "@angular/common";

@NgModule({
    imports: [
        GenericCodeMaintenanceListModule ,
        FormsModule,
        CommonModule,
        DxCheckBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
      declarations:[LoggedInUsersListComponent]
    
})

class LoggedInUsersListModule { }
export{ LoggedInUsersListModule }