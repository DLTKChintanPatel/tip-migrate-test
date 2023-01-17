import {UIRouterModule} from "@uirouter/angular";
import {OperationToCommonRelation} from "./operationToCommonRelation.component";
import {operationToCommonRelationState} from "./operationToCommonRelation.state";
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
        UIRouterModule.forChild({
            states: [
                operationToCommonRelationState
            ]
        }),
        OperationToCommonCritModule,
        OperationToCommonListModule,
        OperationToCommonQueryModule

    ],
    declarations: [OperationToCommonRelation]
})
class OperationToCommonRelationModule { }

export { OperationToCommonRelationModule };
