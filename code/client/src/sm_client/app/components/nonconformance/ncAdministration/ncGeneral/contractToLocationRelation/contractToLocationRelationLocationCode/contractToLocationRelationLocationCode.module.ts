import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ContractToLocationRelationLocationCode } from './contractToLocationRelationLocationCode.component';
import { LocationFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { CommonModule } from "@angular/common";
import { DxTextBoxModule } from 'devextreme-angular';

@NgModule({
    imports: [
        LocationFindFormModule,
        GridModule,
        CommonModule,
        DxTextBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ContractToLocationRelationLocationCode
    ],
})
class ContractToLocationRelationLocationCodeModule { }

export { ContractToLocationRelationLocationCodeModule };
