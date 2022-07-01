import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { mdTaskCodeQueryState } from './mdTaskCodeQuery.state';
import { MdTaskCodeQuery } from './mdTaskCodeQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { DxCheckBoxModule } from "devextreme-angular";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    DxCheckBoxModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        mdTaskCodeQueryState
      ]
    }),
  ],
  declarations: [MdTaskCodeQuery]
})
class MdTaskCodeQueryModule { }

export { MdTaskCodeQueryModule };
