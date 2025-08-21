import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { CommonModule } from '@angular/common';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TmBusinessUnitComponent
    ],
})
class TmBusinessUnitModule { }

export { TmBusinessUnitModule };
