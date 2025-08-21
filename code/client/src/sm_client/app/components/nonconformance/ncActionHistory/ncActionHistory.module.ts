import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { NcActionHistoryComponent } from "./ncActionHistory.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericHistoryModule } from '../../tipTypeParameterComponents/genericHistory/genericHistory.module';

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
    ],
})
export class NcActionHistoryModule {}