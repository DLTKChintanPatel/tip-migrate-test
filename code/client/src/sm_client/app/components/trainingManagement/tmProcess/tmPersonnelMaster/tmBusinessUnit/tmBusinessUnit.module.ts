import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from '@angular/common';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { tmBusinessUnitState } from './tmBusinessUnit.state';
import { TmBusinessUnitComponent } from './tmBusinessUnit.component';
import { TipInfoDrilldownModule } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module';
import { JobCodeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/jobCodeFindForm/jobCodeFindForm.module';
import { LocationFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module';
import { PersonnelIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module';
import { SupplierFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxTextBoxModule } from 'devextreme-angular';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    GridModule,
    TipInfoDrilldownModule,
    JobCodeFindFormModule,
    LocationFindFormModule,
    SupplierFindFormModule,
    PersonnelIdFindFormModule,
    TipAttributeDirectivesModule,
    DxTextBoxModule,
    UIRouterModule.forChild({
      states: [
        tmBusinessUnitState
      ]
    }),
  ],
  declarations: [TmBusinessUnitComponent]
})
class TmBusinessUnitModule { }

export { TmBusinessUnitModule };
