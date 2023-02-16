import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { amTypePopUpState } from "./amTypePopUp.state";
import { AmTypePopUpComponent } from "./amTypePopUp.component";
import { CommonModule } from "@angular/common";

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                amTypePopUpState
            ]
        }),
    ],
    declarations: [AmTypePopUpComponent],
})
class AmTypePopUpModule {};
export { AmTypePopUpModule };