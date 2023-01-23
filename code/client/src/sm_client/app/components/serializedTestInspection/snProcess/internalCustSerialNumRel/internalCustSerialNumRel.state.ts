import {Ng2StateDeclaration} from "@uirouter/angular";
import {InternalCustSerialNumRel} from "./internalCustSerialNumRel.component";

export const internalCustSerialNumRelState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.internalcustserialnumrel",
    url: "/internalcustserialnumrel",
    component: InternalCustSerialNumRel,
    abstract: true,
};
