import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { contractToProgramRelationProgramCodeState } from ...;
import { ContractToProgramRelationProgramCode } from './contractToProgramRelationProgramCode.component';
import { DxTextBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { ProgramFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module';

@NgModule({
  imports: [
    DxTextBoxModule,
    ProgramFindFormModule,
    CommonModule,
    GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ContractToProgramRelationProgramCode]
})
class ContractToProgramRelationProgramCodeModule { }

export { ContractToProgramRelationProgramCodeModule };
