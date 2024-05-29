import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { FactoryFindFormModule } from "../../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { ManufacturerFindFormModule } from "../../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { RIAssociatedSubTierSuppliersListingModule } from "../riAssociatedSubTierSuppliersListing/riAssociatedSubTierSuppliersListing.module";
import { RIInitiation } from "./RIInitiation.component";
import { RISerialNumberModule } from "../RISerialNumber/RISerialNumber.module";
import { RiTraceableElementSelectModule } from "../riTraceableElementSelect/riTraceableElementSelect.module";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ProgramFindFormModule } from "../../../common/findFormAngular/programFindForm/programFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    TipUiSortableModule,
    TipQaUiModule,
    ManufacturerFindFormModule,
    LocationFindFormModule,
    FactoryFindFormModule,
    RIAssociatedSubTierSuppliersListingModule,
    RISerialNumberModule,
    RiTraceableElementSelectModule,
    TipAttributeDirectivesModule,
    ProgramFindFormModule,

],
  declarations: [RIInitiation],
  entryComponents: [],
  exports:[RIInitiation]
})
export class RIInitiationModule { }


