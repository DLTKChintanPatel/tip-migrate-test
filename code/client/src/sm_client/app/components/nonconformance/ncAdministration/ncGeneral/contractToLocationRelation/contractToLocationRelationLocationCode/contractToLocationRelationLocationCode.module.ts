import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { contractToLocationRelationLocationCodeState } from './contractToLocationRelationLocationCode.state';
import { ContractToLocationRelationLocationCode } from './contractToLocationRelationLocationCode.component';
import { LocationFindFormModule } from '../../../../../common/findFormAngular/locationFindForm/locationFindForm.module';
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { CommonModule } from "@angular/common";
import { DxTextBoxModule } from "devextreme-angular";

@NgModule({
  imports: [
    LocationFindFormModule,
    GridModule,
    CommonModule,
    DxTextBoxModule,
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
