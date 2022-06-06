import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { complaintCodeQueryState } from './complaintCodeQuery.state';
import { ComplaintCodeQuery } from './complaintCodeQuery.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import {FormsModule} from "@angular/forms";
import {DxCheckBoxModule} from "devextreme-angular";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        GridModule,
        FormsModule,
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
