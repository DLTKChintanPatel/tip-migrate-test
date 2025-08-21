import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { SfeQueryBuilderComponent } from "./sfe-query-builder.component";
import { NgMultiSelectDropDownModule } from "ng-multiselect-dropdown";
import { TipQaUiModule } from "../tip-qa-ui/tip-qa-ui.module";
import { DxCheckBoxModule } from "devextreme-angular/ui/check-box";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        NgMultiSelectDropDownModule,
        TipQaUiModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        LoginIdFindFormModule],
    declarations: [SfeQueryBuilderComponent],
    exports: [
        SfeQueryBuilderComponent
    ],})
class SfeQueryBuilderModule { }

export { SfeQueryBuilderModule };