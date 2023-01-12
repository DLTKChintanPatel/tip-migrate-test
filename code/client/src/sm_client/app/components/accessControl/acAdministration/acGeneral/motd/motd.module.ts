import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { MotdQueryModule } from "./motdQuery/motdQuery.module";
import { Motd } from "./motd.component";
import { motdState } from "./motd.state";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { MotdListModule } from "./motdList/motdList.module";
import { MotdDetailModule } from "./motddetail/motdDetail.module";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
        GenericCodeMaintenanceTabsModule,
        UIRouterModule.forChild({
            states: [
                motdState
            ]
        }),
        MotdQueryModule,
        MotdListModule,
        MotdDetailModule
    ],
    declarations: [ Motd ]
})

export class MotdModule {};