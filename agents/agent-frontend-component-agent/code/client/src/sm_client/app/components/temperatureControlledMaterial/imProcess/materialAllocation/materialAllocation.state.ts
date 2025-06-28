import { Ng2StateDeclaration } from "@uirouter/angular";
import { MaterialAllocation } from "./materialAllocation.component";

export const materialAllocationState: Ng2StateDeclaration = {
    name: 'app.materialallocation',
    url: '/materialallocation',
    component: MaterialAllocation
}
