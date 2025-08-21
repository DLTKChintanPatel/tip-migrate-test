import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { FactoryFindFormModule } from "../../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { ManufacturerFindFormModule } from "../../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { RiAssociatedSubTierSuppliersListingModule } from "../riAssociatedSubTierSuppliersListing/riAssociatedSubTierSuppliersListing.module";
import { RIInitiation } from "./RIInitiation.component";
import { RISerialNumberModule } from "../RISerialNumber/RISerialNumber.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ProgramFindFormModule } from "../../../common/findFormAngular/programFindForm/programFindForm.module";
// import { ProgramFindFormModule } from './RIInitiation.component';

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
        RiAssociatedSubTierSuppliersListingModule,
        RISerialNumberModule,
        TipAttributeDirectivesModule,
        ProgramFindFormModule,
        ProgramFindFormModule,
        RIInitiation
    ],
    exports: [RIInitiation],
})
export class RIInitiationModule {}

