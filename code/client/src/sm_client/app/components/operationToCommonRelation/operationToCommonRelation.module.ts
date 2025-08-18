// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import { RouterModule } from "@angular/router";import {OperationToCommonRelation} from "./operationToCommonRelation.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {operationToCommonRelationState} from "./operationToCommonRelation.state";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {NgModule} from "@angular/core";
import {OperationToCommonCritModule} from "./operationToCommonCrit/operationToCommonCrit.module";
import {OperationToCommonListModule} from "./operationToCommonList/operationToCommonList.module";
import {OperationToCommonQueryModule} from "./operationToCommonQuery/operationToCommonQuery.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
       // TipAttributeDirectivesModule,
        //GenericCodeMaintenanceQueryModule,
        //GenericCodeMaintenanceQueryButtonRowModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        OperationToCommonCritModule,
        OperationToCommonListModule,
        OperationToCommonQueryModule

    ],
    declarations: [OperationToCommonRelation]
})
class OperationToCommonRelationModule { }

export { OperationToCommonRelationModule };
