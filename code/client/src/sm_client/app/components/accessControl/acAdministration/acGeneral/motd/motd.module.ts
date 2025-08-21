import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { MotdQueryModule } from "./motdQuery/motdQuery.module";
import { Motd } from "./motd.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { MotdListModule } from "./motdList/motdList.module";
import { MotdDetailModule } from "./motddetail/motdDetail.module";
import { FormsModule } from '@angular/forms';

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
    declarations: [ Motd ],})

export class MotdModule {};