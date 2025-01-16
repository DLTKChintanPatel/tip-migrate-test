import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import {riPartGroupQueryState} from "./riPartGroupQuery.state";
import {RiPartGroupQuery} from "./riPartGroupQuery.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                riPartGroupQueryState
            ]
        }),
        DxCheckBoxModule,
    ],
    declarations: [RiPartGroupQuery]
})
class RiPartGroupQueryModule { }

export { RiPartGroupQueryModule };
