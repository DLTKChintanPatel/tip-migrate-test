// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import { NgModule } from "@angular/core";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {operationToCommonListState} from [state file];
import {OperationToCommonList} from "./operationToCommonList.component";
import {GridModule} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule,
        OperationToCommonList
    ],
})
class OperationToCommonListModule { }

export { OperationToCommonListModule };
