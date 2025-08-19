

import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { IpMainComponent } from "./ipMain.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { ipMainState } from ...;
import { IpMainIdentModule } from "./ipMainIdent/ipMainIdent.module";
import { IpMainListModule } from "./ipMainList/ipMainList.module";
import { IpMainSerialtModule } from "./ipMainSerial/ipMainSerial.module";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        IpMainListModule,
        IpMainIdentModule,
        IpMainSerialtModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ IpMainComponent ]
})

export class IpMainModule {};