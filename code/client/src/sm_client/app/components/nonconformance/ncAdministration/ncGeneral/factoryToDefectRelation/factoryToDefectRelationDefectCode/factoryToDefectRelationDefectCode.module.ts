import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { factoryToDefectRelationDefectCodeState } from ...;
import { FactoryToDefectRelationDefectCode } from './factoryToDefectRelationDefectCode.component';
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { CommonModule } from "@angular/common";
import { DxTextBoxModule } from "devextreme-angular";
import { DefectCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module";

@NgModule({
  imports: [
    GridModule,
    CommonModule,
    DxTextBoxModule,
    DefectCodeFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [FactoryToDefectRelationDefectCode]
})
class FactoryToDefectRelationDefectCodeModule { }

export { FactoryToDefectRelationDefectCodeModule };
