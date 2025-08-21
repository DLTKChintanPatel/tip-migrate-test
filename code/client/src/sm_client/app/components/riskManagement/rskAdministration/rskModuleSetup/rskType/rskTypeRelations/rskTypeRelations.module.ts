import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RskTypeRelationsComponent } from './rskTypeRelations.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { RskTypeRelApprovalGroupModule } from "./rskTypeRelApprovalGroup/rskTypeRelApprovalGroup.module";
import { RskTypeRelPotentialAreasOfImpactModule } from "./rskTypeRelPotentialAreasOfImpact/rskTypeRelPotentialAreasOfImpact.module";
import { RskTypeRelProcessReportModule } from "./rskTypeRelProcessReport/rskTypeRelProcessReport.module";
// import { RskTypeRelCaTypeModule } from './rskTypeRelations.component';

@NgModule({
  imports: [
    RskTypeRelApprovalGroupModule,
    RskTypeRelPotentialAreasOfImpactModule,
    RskTypeRelProcessReportModule,
    // RskTypeRelCaTypeModule,
        // MIGRATION: Angular Router will be configured separately
  ],
  declarations: [ RskTypeRelationsComponent ],
  
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class RskTypeRelationsModule { }

export { RskTypeRelationsModule };
