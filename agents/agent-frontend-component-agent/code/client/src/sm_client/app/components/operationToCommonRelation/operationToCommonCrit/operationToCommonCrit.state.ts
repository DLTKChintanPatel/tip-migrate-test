import {Ng2StateDeclaration} from "@uirouter/angular";
import {OperationToCommonCrit} from "./operationToCommonCrit.component";

export const OperationToCommonCritState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.operationtocommonrelation.operationtocommoncriteria",
    url: "/operationtocommoncriteria",
    component: OperationToCommonCrit
};
