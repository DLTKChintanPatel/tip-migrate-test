
import {Ng2StateDeclaration} from "@uirouter/angular";
import { ReceivingInspectionIdentification } from "./receivingInspectionIdentification.component";

export const ReceivingInspectionIdentificationState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.receivinginspection.receivinginspectionidentification",
    url: "/receivinginspectionidentification",
    component: ReceivingInspectionIdentification,
    params: {
        "risn": null,
        "stateToReturn": null,
        "sessionSn": null,
    }
};
