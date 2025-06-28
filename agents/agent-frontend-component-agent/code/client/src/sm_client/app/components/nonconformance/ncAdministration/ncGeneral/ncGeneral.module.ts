import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";

import { FactoryToOperationRelationModule } from "./factoryToOperationRelation/factoryToOperationRelation.module";
import { DayOfWeekModule } from "./dayOfWeek/dayOfWeek.module";
import { FactoryToDispositionRelationModule } from "./factoryToDispositionRelation/factoryToDispositionRelation.module"

@NgModule({
    imports: [
        BrowserModule,
        DayOfWeekModule,
        FactoryToOperationRelationModule,
        FactoryToDispositionRelationModule,

    ],
    declarations: [],
})

export class NcGeneralModule {};