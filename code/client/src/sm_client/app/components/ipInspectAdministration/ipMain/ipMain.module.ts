

import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { IpMainComponent } from "./ipMain.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { IpMainIdentModule } from "./ipMainIdent/ipMainIdent.module";
import { IpMainListModule } from "./ipMainList/ipMainList.module";
import { IpMainSerialModule } from './ipMainSerial/ipMainSerial.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        IpMainListModule,
        IpMainIdentModule,
        IpMainSerialModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ IpMainComponent ],
})

export class IpMainModule {};