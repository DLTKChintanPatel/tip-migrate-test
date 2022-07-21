import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { contractToProgramRelationProgramCodeState } from './contractToProgramRelationProgramCode.state';
import { ContractToProgramRelationProgramCode } from './contractToProgramRelationProgramCode.component';
import {TipAttributeDirectivesModule} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxTextBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { ProgramFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    DxTextBoxModule,
    ProgramFindFormModule,
    CommonModule,
    GridModule,
    UIRouterModule.forChild({
      states: [
        contractToProgramRelationProgramCodeState
      ]
    }),
  ],
  declarations: [ContractToProgramRelationProgramCode]
})
class ContractToProgramRelationProgramCodeModule { }

export { ContractToProgramRelationProgramCodeModule };
