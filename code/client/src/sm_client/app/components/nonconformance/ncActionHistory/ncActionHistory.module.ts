import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { NcActionHistoryComponent } from "./ncActionHistory.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { NcActionHistoryState } from ...;
import { GenericHistoryModule } from "../../tipTypeParameterComponents/genericHistory/genericHistory.module";

@NgModule({
    imports: [
        CommonModule,
        GenericHistoryModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [
        NcActionHistoryComponent
    ],
    exports: [
        NcActionHistoryComponent
    ]
})
export class NcActionHistoryModule {}