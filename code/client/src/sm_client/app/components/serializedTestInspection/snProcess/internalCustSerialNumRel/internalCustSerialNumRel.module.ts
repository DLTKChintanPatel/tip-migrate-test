import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import {InternalCustSerialNumRel} from "./internalCustSerialNumRel.component";
import {internalCustSerialNumRelState} from "./internalCustSerialNumRel.state";
import {InternalCustSerialNumRelQueryModule} from "./internalCustSerialNumRelQuery/internalCustSerialNumRelQuery.module";
import {InternalCustSerialNumRelListModule} from "./internalCustSerialNumRelList/internalCustSerialNumRelList.module";
import {InternalCustSerialNumRelFormViewModule} from "./internalCustSerialNumRelFormView/internalCustSerialNumRelFormView.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                internalCustSerialNumRelState
            ]
        }),
        InternalCustSerialNumRelQueryModule,
        InternalCustSerialNumRelListModule,
        InternalCustSerialNumRelFormViewModule
    ],
    declarations: [InternalCustSerialNumRel]
})
class InternalCustSerialNumRelModule { }

export { InternalCustSerialNumRelModule };
