import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { ManufacturerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
//import {RITraceability}// from "../../../receivingInspection/receivingInspectionModals/RITraceability/RITraceability";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { RITraceability } from "./RITraceability.component";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        ManufacturerFindFormModule,
        TipDateFieldModule,
        RITraceability
    ],
    exports: [RITraceability]
})
export class RITraceabilityModule {}

