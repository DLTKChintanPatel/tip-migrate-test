import { Ng2StateDeclaration } from "@uirouter/angular";
import { GtMasterPropertyRecordComponent } from "./gtMasterPropertyRecord.component";

export const gtMasterPropertyRecordState: Ng2StateDeclaration = {
    name: 'app.gtmaster.gtmasterpropertyrecord',
    url: '/gtmasterpropertyrecord',
    component: GtMasterPropertyRecordComponent,
}