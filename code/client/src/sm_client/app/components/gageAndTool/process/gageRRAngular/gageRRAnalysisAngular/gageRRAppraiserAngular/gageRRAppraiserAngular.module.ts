import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { gageRRAppraiserAngularState } from "./gageRRAppraiserAngular.state";
import { GageRRAppraiserAngular } from "./gageRRAppraiserAngular.component";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { FormsModule } from "@angular/forms";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                gageRRAppraiserAngularState
            ]
        }),
        LoginIdFindFormModule,
        PartNumberFindFormModule,
        FormsModule
    ],
    declarations: [ GageRRAppraiserAngular ]
})

export class GageRRAppraiserAngularModule {};