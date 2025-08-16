import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { FactoryFindFormModule } from "../../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { ManufacturerFindFormModule } from "../../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { RIAssociatedSubTierSuppliersListingModule } from "../riAssociatedSubTierSuppliersListing/riAssociatedSubTierSuppliersListing.module";
import { RIInitiation } from "./RIInitiation.component";
import { RISerialNumberModule } from "../RISerialNumber/RISerialNumber.module";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ProgramFindFormModule } from "../../../common/findFormAngular/programFindForm/programFindForm.module";
import { ProjectFindFormModule } from "../../../common/findFormAngular/projectFindForm/projectFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    TipUiSortableModule,
    DragDropModule,
    TipQaUiModule,
    ManufacturerFindFormModule,
    LocationFindFormModule,
    FactoryFindFormModule,
    RIAssociatedSubTierSuppliersListingModule,
    RISerialNumberModule,
    TipAttributeDirectivesModule,
    ProgramFindFormModule,
    ProjectFindFormModule,
],
  declarations: [RIInitiation],
  
  exports:[RIInitiation]
})
export class RIInitiationModule { }


