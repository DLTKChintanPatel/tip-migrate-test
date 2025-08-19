// // LINT_TAG 84BD42B6142ED455D2EDFD034D10FC813357415F7949E68D467FB987ED0A273E
import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { mdManufacturingPlanOperationCodeDefectCodeRelationState } from ...;

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
  
})
class MdManufacturingPlanOperationCodeDefectCodeRelationModule { }

export { MdManufacturingPlanOperationCodeDefectCodeRelationModule };
