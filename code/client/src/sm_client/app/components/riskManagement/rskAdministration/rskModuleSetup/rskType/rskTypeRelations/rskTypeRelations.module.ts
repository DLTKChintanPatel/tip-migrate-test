import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RskTypeRelationsComponent } from './rskTypeRelations.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { rskTypeRelationsState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ RskTypeRelationsComponent ],
  
})
class RskTypeRelationsModule { }

export { RskTypeRelationsModule };
