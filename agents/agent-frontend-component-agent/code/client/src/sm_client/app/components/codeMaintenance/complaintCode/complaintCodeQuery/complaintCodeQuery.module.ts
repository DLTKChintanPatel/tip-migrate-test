import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";

import { complaintCodeQueryState } from './complaintCodeQuery.state';
import { ComplaintCodeQuery } from './complaintCodeQuery.component';
import {FormsModule} from "@angular/forms";
import {DxCheckBoxModule} from "devextreme-angular";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                complaintCodeQueryState
            ]
        }),
    ],
    declarations: [ComplaintCodeQuery]
})
class ComplaintCodeQueryModule { }

export { ComplaintCodeQueryModule };
