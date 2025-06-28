import {Ng2StateDeclaration} from "@uirouter/angular";
import {InternalCustSerialNumRelList} from "./internalCustSerialNumRelList.component";

export const internalCustSerialNumRelListState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.internalcustserialnumrel.internalcustserialnumrellist",
    url: "/internalcustserialnumrellist",
    component: InternalCustSerialNumRelList,
};
