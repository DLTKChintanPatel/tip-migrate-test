import {Ng2StateDeclaration} from "@uirouter/angular";
import {PmrCorrectiveAction} from "./pmrCorrectiveAction.component";

export const PmrCorrectiveActionState: Ng2StateDeclaration = {
    name: "app.processmonthlyresults.pmrcorrectiveaction",
    url: "/pmrcorrectiveaction",
    component: PmrCorrectiveAction,
};
