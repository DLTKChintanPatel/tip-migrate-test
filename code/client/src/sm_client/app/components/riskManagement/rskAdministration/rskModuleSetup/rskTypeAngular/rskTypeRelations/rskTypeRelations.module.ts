import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { RskTypeRelationsComponent } from './rskTypeRelations.component';
import { rskTypeRelationsState } from './rskTypeRelations.state';
import { RskTypeRelApprovalGroupModule } from "./rskTypeRelApprovalGroup/rskTypeRelApprovalGroup.module";
import { RskTypeRelPotentialAreasOfImpactModule } from "./rskTypeRelPotentialAreasOfImpact/rskTypeRelPotentialAreasOfImpact.module";
import { RskTypeRelProcessReportModule } from "./rskTypeRelProcessReport/rskTypeRelProcessReport.module";
import { RskTypeRelCaTypeModule } from "./rskTypeRelCaType/rskTypeRelCaType.module";

@NgModule({
  imports: [
    RskTypeRelApprovalGroupModule,
    RskTypeRelPotentialAreasOfImpactModule,
    RskTypeRelProcessReportModule,
    RskTypeRelCaTypeModule,
    UIRouterModule.forChild({
      states: [ rskTypeRelationsState ],
    }),
  ],
  declarations: [ RskTypeRelationsComponent ],
  entryComponents: []
})
class RskTypeRelationsModule { }

export { RskTypeRelationsModule };
