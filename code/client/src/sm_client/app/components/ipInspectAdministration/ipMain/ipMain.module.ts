

import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { IpMainComponent } from "./ipMain.component";
import { ipMainState } from "./ipMain.state";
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
        UIRouterModule.forChild({
            states: [
                ipMainState
            ]
        }),
    ],
    declarations: [ IpMainComponent ]
})

export class IpMainModule {};