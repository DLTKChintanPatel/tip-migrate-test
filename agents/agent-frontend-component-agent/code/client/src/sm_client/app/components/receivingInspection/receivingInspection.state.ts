
import {Ng2StateDeclaration} from "@uirouter/angular";
import { ReceivingInspection } from "./receivingInspection.component";

export const ReceivingInspectionState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.receivinginspection",
    url: "/receivinginspection",
    abstract: true,
    component: ReceivingInspection
};
