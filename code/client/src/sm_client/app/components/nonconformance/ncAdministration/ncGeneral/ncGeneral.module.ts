import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { FactoryToOperationRelationModule } from "./factoryToOperationRelation/factoryToOperationRelation.module";
import { DayofweekModule } from "./dayOfWeek/dayOfWeek.module";
import { FactoryToDispositionRelationModule } from './factoryToDispositionRelation/factoryToDispositionRelation.module';

@NgModule({
    imports: [
        CommonModule,
        DayofweekModule,
        FactoryToOperationRelationModule,
        FactoryToDispositionRelationModule],
    declarations: [],
})

export class NcGeneralModule {};