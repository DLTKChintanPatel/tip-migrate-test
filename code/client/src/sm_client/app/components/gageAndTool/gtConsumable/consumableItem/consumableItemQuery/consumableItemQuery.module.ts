import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ConsumableItemQuery } from './consumableItemQuery.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { AssetCategoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetCategoryFindForm/assetCategoryFindForm.module";
import { ManufacturerFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        AssetCategoryFindFormModule,
        ManufacturerFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ConsumableItemQuery
    ],
})
class ConsumableItemQueryModule { }

export { ConsumableItemQueryModule };
