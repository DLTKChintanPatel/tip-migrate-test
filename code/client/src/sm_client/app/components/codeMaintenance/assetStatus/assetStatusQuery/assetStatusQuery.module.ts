import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { assetStatusQueryState } from './assetStatusQuery.state';
import { AssetStatusQuery } from './assetStatusQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import {DxCheckBoxModule} from "devextreme-angular";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        UIRouterModule.forChild({
            states: [
                assetStatusQueryState
            ]
        }),
        DxCheckBoxModule,
    ],
  declarations: [AssetStatusQuery]
})
class AssetStatusQueryModule { }

export { AssetStatusQueryModule };
