import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import {InternalCustSerialNumRel} from "./internalCustSerialNumRel.component";
// MIGRATION: State import disabled
// import {internalCustSerialNumRelState} from [state file];
import {InternalCustSerialNumRelQueryModule} from "./internalCustSerialNumRelQuery/internalCustSerialNumRelQuery.module";
import {InternalCustSerialNumRelListModule} from "./internalCustSerialNumRelList/internalCustSerialNumRelList.module";
// import {InternalCustSerialNumRelFormViewModule} from './internalCustSerialNumRel.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        InternalCustSerialNumRelQueryModule,
        InternalCustSerialNumRelListModule,
        // InternalCustSerialNumRelFormViewModule
    ],
    declarations: [InternalCustSerialNumRel],
})
class InternalCustSerialNumRelModule { }

export { InternalCustSerialNumRelModule };
