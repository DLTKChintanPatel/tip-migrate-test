import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { IpGlobalParamsHistory } from "./ipGlobalParamsHistory.component";
import { ipGlobalParamsHistoryState } from "./ipGlobalParamsHistory.state";


@NgModule({
    imports: [
       CommonModule,
       FormsModule,
       GridModule,
       UIRouterModule.forChild({
        states: [
            ipGlobalParamsHistoryState    
        ]
    })
    ],
    declarations: [IpGlobalParamsHistory]
   
})
class IpGlobalParamsHistoryModule {};

export { IpGlobalParamsHistoryModule };