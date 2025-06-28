import {Ng2StateDeclaration} from "@uirouter/angular";
import {OperationToCommonList} from "./operationToCommonList.component";

export const operationToCommonListState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.operationtocommonrelation.operationtocommonlist",
    url: "/operationtocommonlist",
    component: OperationToCommonList
};
