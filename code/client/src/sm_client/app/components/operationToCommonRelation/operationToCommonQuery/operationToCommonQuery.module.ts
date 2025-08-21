// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import { NgModule } from "@angular/core";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {operationToCommonQueryState} from [state file];
import {OperationToCommonQuery} from "./operationToCommonQuery.component";
import {DxCheckBoxModule} from "devextreme-angular";
import { OperationFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DxCheckBoxModule,
        OperationFindFormModule],
    declarations: [OperationToCommonQuery],})
class OperationToCommonQueryModule { }

export { OperationToCommonQueryModule };
