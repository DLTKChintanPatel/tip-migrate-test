import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TipConditionFormatDetailComponent } from "./tip-condition-format-detail.component";
import { GridModule } from "../../grid/grid.module";
import { TipQaUiModule } from "../../tip-qa-ui/tip-qa-ui.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { NotificationTemplateFindFormModule } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { DxColorBoxModule } from "devextreme-angular/ui/color-box";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        TipQaUiModule,
        GridModule,
        LoginIdFindFormModule,
        NotificationTemplateFindFormModule,
        DxColorBoxModule,
        TipAttributeDirectivesModule,
        TipConditionFormatDetailComponent
    ],
    exports: [
        TipConditionFormatDetailComponent
    ],
})
class TipConditionFormatDetailModule { }

export { TipConditionFormatDetailModule };