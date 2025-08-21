import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { GenericHistoryModule } from "../../tipTypeParameterComponents/genericHistory/genericHistory.module";
import { ChActionHistoryComponent } from "./chActionHistory.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [ 
        CommonModule,
        GenericHistoryModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ChActionHistoryComponent],
})

export class ChActionHistoryModule {  }