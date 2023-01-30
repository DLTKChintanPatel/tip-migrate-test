import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CmIdentificationComponent } from "./cmIdentification.component";
import { cmIdentificationState } from "./cmIdentification.state";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
          states: [
            cmIdentificationState
          ]
        }),
    ],
    declarations: [
        CmIdentificationComponent
    ],
    exports: [
        CmIdentificationComponent
    ]
})
export class CmIdentificationModule {}