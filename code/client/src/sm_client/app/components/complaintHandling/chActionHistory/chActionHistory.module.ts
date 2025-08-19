import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GenericHistoryModule } from "../../tipTypeParameterComponents/genericHistory/genericHistory.module";
import { ChActionHistoryComponent } from "./chActionHistory.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { chActionHistoryState } from ...;

@NgModule({
    imports: [ 
        CommonModule,
        GenericHistoryModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ChActionHistoryComponent]
})

export class ChActionHistoryModule {  }