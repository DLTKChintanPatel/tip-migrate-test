import { Ng2StateDeclaration } from "@uirouter/angular";
import { AmTypeCriteriaComponent } from "./amTypeCriteria.component";

export const amTypeCriteriaState: Ng2StateDeclaration = {
    name: 'app.amtype.amtypecriteria',
    url: '/amtypecriteria',
    component: AmTypeCriteriaComponent
}