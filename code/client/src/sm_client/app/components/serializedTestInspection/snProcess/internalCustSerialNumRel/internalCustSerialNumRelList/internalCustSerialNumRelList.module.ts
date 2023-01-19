import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import {TipAttributeDirectivesModule} from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {internalCustSerialNumRelState} from "../internalCustSerialNumRel.state";
import {InternalCustSerialNumRel} from "../internalCustSerialNumRel.component";
import {InternalCustSerialNumRelList} from "./internalCustSerialNumRelList.component";
import {internalCustSerialNumRelListState} from "./internalCustSerialNumRelList.state";
import {GridModule} from "../../../../tipBasicComponents/grid/grid.module";




@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                internalCustSerialNumRelListState
            ]
        }),
        GridModule,

    ],
    declarations: [InternalCustSerialNumRelList]
})
class InternalCustSerialNumRelListModule { }

export { InternalCustSerialNumRelListModule };
