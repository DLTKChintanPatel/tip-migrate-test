import { Ng2StateDeclaration } from "@uirouter/angular";
import { RiCommonCriteria } from "./riCommonCriteria.component";

export const riCommonCriteriaState: Ng2StateDeclaration = {
    name: "app.ricommoncriteria",
    url: "/ricommoncriteria",
    component: RiCommonCriteria,
    abstract: true
};