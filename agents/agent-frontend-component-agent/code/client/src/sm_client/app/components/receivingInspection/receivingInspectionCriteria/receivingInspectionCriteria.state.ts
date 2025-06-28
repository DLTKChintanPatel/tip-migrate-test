import {Ng2StateDeclaration} from "@uirouter/angular";
import { ReceivingInspectionCriteria } from "./receivingInspectionCriteria.component";

export const ReceivingInspectionCriteriaState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.receivinginspection.receivinginspectioncriteria",
    url: "/receivinginspectioncriteria",
    component: ReceivingInspectionCriteria
};
