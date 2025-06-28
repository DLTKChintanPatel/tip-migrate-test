import { Ng2StateDeclaration } from "@uirouter/angular";
import { RiCommonCriteriaQuery } from "./riCommonCriteriaQuery.component";

export const riCommonCriteriaQueryState: Ng2StateDeclaration = {
    name: "app.ricommoncriteria.ricommoncriteriaquery",
    url: "/ricommoncriteriaquery",
    component: RiCommonCriteriaQuery,
    params:   {"accessType": null},
};