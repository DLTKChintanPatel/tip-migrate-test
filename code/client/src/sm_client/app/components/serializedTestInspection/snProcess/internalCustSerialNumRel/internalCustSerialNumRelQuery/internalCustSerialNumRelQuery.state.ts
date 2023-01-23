import {Ng2StateDeclaration} from "@uirouter/angular";
import {InternalCustSerialNumRelQuery} from "./internalCustSerialNumRelQuery.component";

export const internalCustSerialNumRelQueryState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.internalcustserialnumrel.internalcustserialnumrelquery",
    url: "/internalcustserialnumrelquery",
    component: InternalCustSerialNumRelQuery,
};
