import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { MotdQueryModule } from "./motdQuery/motdQuery.module";
import { Motd } from "./motd.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { motdState } from ...;
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { MotdListModule } from "./motdList/motdList.module";
import { MotdDetailModule } from "./motddetail/motdDetail.module";
import { FormsModule } from "@angular/forms";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceTabsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        MotdQueryModule,
        MotdListModule,
        MotdDetailModule
    ],
    declarations: [ Motd ]
})

export class MotdModule {};