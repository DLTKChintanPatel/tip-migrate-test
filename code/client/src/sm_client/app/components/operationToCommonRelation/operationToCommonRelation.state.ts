import {Ng2StateDeclaration} from "@uirouter/angular";
import {OperationToCommonRelation} from "./operationToCommonRelation.component";

export const operationToCommonRelationState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.operationtocommonrelation",
    url: "/operationtocommonrelation",
    component: OperationToCommonRelation,
    abstract: true
};
