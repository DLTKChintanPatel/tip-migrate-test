import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { contractToLocationRelationLocationCodeState } from './contractToLocationRelationLocationCode.state';
import { ContractToLocationRelationLocationCode } from './contractToLocationRelationLocationCode.component';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { LocationFindFormModule } from '../../../../../common/findFormAngular/locationFindForm/locationFindForm.module';
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { CommonModule } from "@angular/common";
import { DevExtremeModule, DxCheckBoxModule, DxTemplateModule } from "devextreme-angular";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    LocationFindFormModule,
    GridModule,
    CommonModule,
    DevExtremeModule,
    DxCheckBoxModule,
    UIRouterModule.forChild({
      states: [
        contractToLocationRelationLocationCodeState
      ]
    }),
  ],
  declarations: [ContractToLocationRelationLocationCode]
})
class ContractToLocationRelationLocationCodeModule { }

export { ContractToLocationRelationLocationCodeModule };
