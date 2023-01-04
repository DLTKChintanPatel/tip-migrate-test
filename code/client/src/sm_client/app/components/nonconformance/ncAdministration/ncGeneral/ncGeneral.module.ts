import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";

import { FactoryToOperationRelationModule } from "./factoryToOperationRelation/factoryToOperationRelation.module";
import { DayOfWeekModule } from "./dayOfWeek/dayOfWeek.module";

@NgModule({
    imports: [
        BrowserModule,
        DayOfWeekModule,
        FactoryToOperationRelationModule,

    ],
    declarations: [],
})

export class NcGeneralModule {};