import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { IpGlobalParamsDefault } from "./ipGlobalParamsDefault.component";
import { ipGlobalParamsDefaultState } from "./ipGlobalParamsDefault.state";


@NgModule({
    imports: [
       CommonModule,
       FormsModule,
       UIRouterModule.forChild({
        states: [
            ipGlobalParamsDefaultState    
        ]
    })
    ],
    declarations: [IpGlobalParamsDefault]
   
})
class IpGlobalParamsDefaultModule {};

export { IpGlobalParamsDefaultModule };