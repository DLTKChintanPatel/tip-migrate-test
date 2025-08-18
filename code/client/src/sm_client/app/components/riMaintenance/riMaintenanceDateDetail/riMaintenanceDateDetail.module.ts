import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';;
import { RiMaintenanceDateDetail } from "./riMaintenanceDateDetail.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { RiMaintenanceDateDetailState } from ...;
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipValidationTypeInfoModule } from "../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GridModule,QueryBuilderModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
        TipUiSortableModule,
        TipQaUiModule,
        TipValidationTypeInfoModule
    ],
    declarations: [RiMaintenanceDateDetail]
})
class RiMaintenanceDateDetailModule { }

export { RiMaintenanceDateDetailModule };
