import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";import {TipAttributeDirectivesModule} from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {InternalCustSerialNumRelList} from "./internalCustSerialNumRelList.component";
import {internalCustSerialNumRelListState} from "./internalCustSerialNumRelList.state";
import {GridModule} from "../../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule,

    ],
    declarations: [InternalCustSerialNumRelList]
})
class InternalCustSerialNumRelListModule { }

export { InternalCustSerialNumRelListModule };
