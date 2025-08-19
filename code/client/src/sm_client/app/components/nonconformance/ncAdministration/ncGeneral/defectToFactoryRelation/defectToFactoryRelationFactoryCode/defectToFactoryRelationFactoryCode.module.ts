import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { defectToFactoryRelationFactoryCodeState } from ...;
import { DefectToFactoryRelationFactoryCode } from './defectToFactoryRelationFactoryCode.component';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../../../../../../app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { FactoryFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';

@NgModule({
  imports: [
    DxTextBoxModule,
    CommonModule,
    FormsModule,
    GridModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    FactoryFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [DefectToFactoryRelationFactoryCode]
})
class DefectToFactoryRelationFactoryCodeModule { }

export { DefectToFactoryRelationFactoryCodeModule };
