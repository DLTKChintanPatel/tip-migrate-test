import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';;
import { RiMaintenanceDateDetail } from "./riMaintenanceDateDetail.component";
import { RiMaintenanceDateDetailState } from "./riMaintenanceDateDetail.state";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttributeDirectivesModule } from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TipValidationTypeInfoModule } from "../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                RiMaintenanceDateDetailState
            ]
        }),
        GridModule,
        QueryBuilderModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
        TipUiSortableModule,
        DragDropModule,
        TipQaUiModule,
        TipValidationTypeInfoModule
    ],
    declarations: [RiMaintenanceDateDetail]
})
class RiMaintenanceDateDetailModule { }

export { RiMaintenanceDateDetailModule };
