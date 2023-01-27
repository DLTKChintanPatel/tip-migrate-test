import { NgModule } from "@angular/core";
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
