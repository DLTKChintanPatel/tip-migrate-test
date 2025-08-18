import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";import {InternalCustSerialNumRel} from "./internalCustSerialNumRel.component";
import {internalCustSerialNumRelState} from "./internalCustSerialNumRel.state";
import {InternalCustSerialNumRelQueryModule} from "./internalCustSerialNumRelQuery/internalCustSerialNumRelQuery.module";
import {InternalCustSerialNumRelListModule} from "./internalCustSerialNumRelList/internalCustSerialNumRelList.module";
import {InternalCustSerialNumRelFormViewModule} from "./internalCustSerialNumRelFormView/internalCustSerialNumRelFormView.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        InternalCustSerialNumRelQueryModule,
        InternalCustSerialNumRelListModule,
        InternalCustSerialNumRelFormViewModule
    ],
    declarations: [InternalCustSerialNumRel]
})
class InternalCustSerialNumRelModule { }

export { InternalCustSerialNumRelModule };
