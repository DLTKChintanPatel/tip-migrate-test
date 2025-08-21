import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { AssetFamilyFindFormModule } from "../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { ContractFindFormModule } from "../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { FactoryFindFormModule } from "../../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { FindFormModule } from "../../../common/findFormAngular/genericFindForm/findForm.module";
import { LocationFindFormModule } from "../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { ProgramFindFormModule } from "../../../common/findFormAngular/programFindForm/programFindForm.module";
import { ProjectFindFormModule } from "../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { StockRoomFindFormModule } from "../../../common/findFormAngular/stockRoomFindForm/stockRoomFindForm.module";
import { StockRoomLocFindFormModule } from "../../../common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.module";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { ToolTypeFindFormModule } from "../../../common/findFormAngular/toolTypeFindForm/toolTypeFindForm.module";
import { WorkCenterFindFormModule } from "../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { AssetTransactionQueryComponent } from "./assetTransactionQuery.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        FindFormModule,
        AssetNumberFindFormModule,
        AssetFamilyFindFormModule,
        ToolTypeFindFormModule,
        LoginIdFindFormModule,
        StockRoomLocFindFormModule,
        ProjectFindFormModule,
        ContractFindFormModule,
        FactoryFindFormModule,
        WorkCenterFindFormModule,
        LocationFindFormModule,
        SupplierFindFormModule,
        ProgramFindFormModule,
        CustomerFindFormModule,
        StockRoomFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        AssetTransactionQueryComponent
    ],
})

class AssetTransactionQueryModule { }

export { AssetTransactionQueryModule };