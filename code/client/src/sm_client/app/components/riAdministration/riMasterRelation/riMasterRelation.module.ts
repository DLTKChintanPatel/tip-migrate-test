import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { RiMasterRelationQueryModule } from './riMasterRelationQuery/riMasterRelationQuery.module';
import { RiMasterRelationListModule } from './riMasterRelationList/riMasterRelationList.module';
import { RiMasterRelation }  from './riMasterRelation.component';
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { riMasterRelationState } from "./riMasterRelation.state";
import { FormsModule } from "@angular/forms";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { RiMasterRelationSkipLotModule } from "./riMasterRelationSkipLot/riMasterRelationSkipLot.module";
import { RiMasterRelationSamplingModule } from "./riMasterRelationSampling/riMasterRelationSampling.module";
import { RiMasterRelationFirstReceiptModule } from "./riMasterRelationFirstReceipt/riMasterRelationFirstReceipt.module";
import { ManufacturerFindFormModule } from "../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { PartFamilyFindFormModule } from "../../common/findFormAngular/partFamilyFindForm/partFamilyFindForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    UIRouterModule.forChild({
      states: [
        riMasterRelationState
      ]
    }),
    RiMasterRelationQueryModule,
    RiMasterRelationListModule,
    RiMasterRelationSkipLotModule,
    RiMasterRelationSamplingModule,
    RiMasterRelationFirstReceiptModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
    PartNumberFindFormModule,
    ManufacturerFindFormModule,
    PartFamilyFindFormModule,
    SupplierFindFormModule,
    TipInfoDrilldownModule,
		TipAttributeDirectivesModule,
  ],
  declarations: [ RiMasterRelation ],
  
})
class RiMasterRelationModule { }

export { RiMasterRelationModule };
