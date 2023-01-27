import {Ng2StateDeclaration} from "@uirouter/angular";
import {OperationToCommonQuery} from "./operationToCommonQuery.component";

export const operationToCommonQueryState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.operationtocommonrelation.operationtocommonquery",
    url: "/operationtocommonquery",
    component: OperationToCommonQuery
};
